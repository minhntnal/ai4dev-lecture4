# Data Model: Note-Taking Application

## Phase 1: Design & Contracts

### Entities

*   **Note**: Represents a single piece of user-created content.
    *   **Fields**:
        *   `id`: UUID (auto-generated)
        *   `title`: string (auto-generated or user-defined)
        *   `content`: string (text)
        *   `createdAt`: timestamp
        *   `lastModified`: timestamp
    *   **Relationships**: None (single-user application)
    *   **Validation rules**:
        *   `id`: MUST be a valid UUID.
        *   `title`: MUST be auto-generated if the user doesn't provide one.
        *   `content`: MUST be a string.
    *   **State transitions**: None (simple note creation, editing, and deletion)