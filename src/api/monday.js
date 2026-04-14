/**
 * Haareksperten — Monday.com CRM Integration
 *
 * HOW TO CONFIGURE:
 *  1. Create a Monday.com account and board named e.g. "Haareksperten Leads"
 *  2. Generate an API token: Account → Admin → API → Create API token
 *  3. Find your board ID from the board URL: monday.com/boards/<BOARD_ID>
 *  4. Create a .env file at project root:
 *       VITE_MONDAY_API_TOKEN=your_token_here
 *       VITE_MONDAY_BOARD_ID=your_board_id_here
 *  5. The board should have these columns (adjust COLUMN_IDS if different):
 *       - Name (default text column)
 *       - Phone (phone column)    → id: "phone"
 *       - Email (email column)    → id: "email"
 *       - Treatment (dropdown)    → id: "dropdown"
 *       - Message (long text)     → id: "long_text"
 *       - Status (status column)  → id: "status" (auto-set to "Ny henvendelse")
 *
 * COLUMN IDs: Monday uses internal column IDs. You can find them at:
 *   https://developer.monday.com/api-reference/reference/columns
 *   Or via the Monday API explorer.
 */

const MONDAY_API_URL = 'https://api.monday.com/v2'

// Read from environment variables (set in .env file)
const API_TOKEN = import.meta.env.VITE_MONDAY_API_TOKEN || ''
const BOARD_ID = import.meta.env.VITE_MONDAY_BOARD_ID || ''

/**
 * Column ID map — update these to match your actual Monday.com board column IDs.
 * To find column IDs: In Monday, click the column header menu → "Column settings" → the id is in the URL,
 * or query them via the API: query { boards(ids: [BOARD_ID]) { columns { id title } } }
 */
const COLUMN_IDS = {
  phone: 'phone',          // Phone column
  email: 'email',          // Email column
  treatment: 'dropdown',   // Dropdown column for treatment type
  message: 'long_text',    // Long-text column for message
  status: 'status',        // Status column
  source: 'text',          // Text column for lead source
}

/**
 * Creates a new lead item on the Monday.com board.
 *
 * @param {Object} lead
 * @param {string} lead.name        - Full name
 * @param {string} lead.phone       - Phone number
 * @param {string} lead.email       - Email address
 * @param {string} lead.treatment   - Treatment interest (e.g. "Sapphire FUE")
 * @param {string} lead.message     - Optional message / notes
 * @returns {Promise<{ success: boolean, itemId?: string, error?: string }>}
 */
export async function createLead({ name, phone, email, treatment, message }) {
  if (!API_TOKEN || !BOARD_ID) {
    console.warn('[Monday] API token or Board ID not configured. Set VITE_MONDAY_API_TOKEN and VITE_MONDAY_BOARD_ID in .env')
    // Return success in dev so the form UX still works without credentials
    return { success: true, itemId: 'dev-mock', mock: true }
  }

  const columnValues = JSON.stringify({
    [COLUMN_IDS.phone]: { phone, countryShortName: 'NO' },
    [COLUMN_IDS.email]: { email, text: email },
    [COLUMN_IDS.treatment]: { label: treatment },
    [COLUMN_IDS.message]: { text: message || '' },
    [COLUMN_IDS.status]: { label: 'Ny henvendelse' },
    [COLUMN_IDS.source]: 'Nettside',
  })

  const query = `
    mutation CreateLead($boardId: ID!, $itemName: String!, $columnValues: JSON!) {
      create_item(
        board_id: $boardId
        item_name: $itemName
        column_values: $columnValues
      ) {
        id
        name
      }
    }
  `

  const variables = {
    boardId: BOARD_ID,
    itemName: name,
    columnValues,
  }

  try {
    const response = await fetch(MONDAY_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: API_TOKEN,
        'API-Version': '2024-01',
      },
      body: JSON.stringify({ query, variables }),
    })

    if (!response.ok) {
      const text = await response.text()
      throw new Error(`HTTP ${response.status}: ${text}`)
    }

    const data = await response.json()

    if (data.errors?.length) {
      throw new Error(data.errors.map((e) => e.message).join(', '))
    }

    const itemId = data?.data?.create_item?.id
    return { success: true, itemId }
  } catch (err) {
    console.error('[Monday] Failed to create lead:', err)
    return { success: false, error: err.message || 'Unknown error' }
  }
}

/**
 * Updates an existing item's status on the board.
 *
 * @param {string} itemId
 * @param {string} statusLabel  - e.g. "Kontaktet", "Konsultasjon booket", "Avsluttet"
 */
export async function updateLeadStatus(itemId, statusLabel) {
  if (!API_TOKEN || !BOARD_ID) return { success: false, error: 'Not configured' }

  const query = `
    mutation UpdateStatus($boardId: ID!, $itemId: ID!, $columnId: String!, $value: JSON!) {
      change_column_value(
        board_id: $boardId
        item_id: $itemId
        column_id: $columnId
        value: $value
      ) {
        id
      }
    }
  `

  const variables = {
    boardId: BOARD_ID,
    itemId,
    columnId: COLUMN_IDS.status,
    value: JSON.stringify({ label: statusLabel }),
  }

  try {
    const response = await fetch(MONDAY_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: API_TOKEN,
        'API-Version': '2024-01',
      },
      body: JSON.stringify({ query, variables }),
    })

    const data = await response.json()
    if (data.errors?.length) throw new Error(data.errors.map((e) => e.message).join(', '))
    return { success: true }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

/**
 * Retrieves all leads from the board (useful for an admin dashboard).
 *
 * @returns {Promise<Array>}
 */
export async function getLeads() {
  if (!API_TOKEN || !BOARD_ID) return []

  const query = `
    query GetLeads($boardId: ID!) {
      boards(ids: [$boardId]) {
        items_page(limit: 100) {
          items {
            id
            name
            created_at
            column_values {
              id
              text
              value
            }
          }
        }
      }
    }
  `

  try {
    const response = await fetch(MONDAY_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: API_TOKEN,
        'API-Version': '2024-01',
      },
      body: JSON.stringify({ query, variables: { boardId: BOARD_ID } }),
    })

    const data = await response.json()
    return data?.data?.boards?.[0]?.items_page?.items ?? []
  } catch (err) {
    console.error('[Monday] Failed to fetch leads:', err)
    return []
  }
}
