# Tasks: Note-Taking Application

## Overview

This document outlines the development tasks for the Note-Taking Application, organized by user story and prioritized for incremental delivery. Each task is designed to be specific and actionable.

## Implementation Strategy

The development will follow an MVP-first approach, focusing on delivering core user stories in priority order. Each user story phase aims to be an independently testable increment.

## Phase 1: Setup

These tasks establish the foundational project environment.

- [ ] T001 Create project structure based on `plan.md` (e.g., `src/components/`, `src/pages/`, `src/services/`, `src/utils/`, `tests/unit/`, `tests/integration/`)
- [ ] T002 Set up Vite and React 19 in `src/main.tsx` and `index.html`
- [ ] T003 Configure Tailwind CSS in `src/styles.css` and `tailwind.config.js`
- [ ] T004 Integrate Shadcn UI components (e.g., button, dialog)

## Phase 2: Foundational

These tasks implement core services and data models that are prerequisites for all user stories.

- [x] T005 Implement localStorage service for note persistence in `src/services/localStorageService.ts`
- [x] T006 Create Note model and associated TypeScript types in `src/types/note.ts` (Attributes: `id: string`, `title: string`, `content: string`, `createdAt: Date`, `updatedAt: Date`)

## Phase 3: User Story 1 - Create a New Note (Priority: P1)

**Story Goal**: As a user, I want to quickly create a new note so I can capture my thoughts without delay.

**Independent Test Criteria**: Open the application, create a note, and verify it appears in the list of notes.

**Implementation Tasks**:

- [ ] T007 [P] [US1] Implement NoteList component to display notes in `src/components/NoteList.tsx`
- [ ] T008 [P] [US1] Implement NoteEditor component for creating and editing notes in `src/components/NoteEditor.tsx`
- [ ] T009 [US1] Implement logic for auto-generating note titles based on content or timestamp in `src/utils/noteUtils.ts`
- [ ] T010 [US1] Implement auto-saving functionality for notes in `src/hooks/useAutoSave.ts`
- [ ] T011 [US1] Add "New Note" button functionality in `src/components/NewNoteButton.tsx` and integrate into `src/pages/HomePage.tsx`

## Phase 4: User Story 2 - View and Edit an Existing Note (Priority: P1)

**Story Goal**: As a user, I want to view and edit my existing notes so I can review and update my captured information.

**Independent Test Criteria**: Create a note, select it from the list, view its content, make changes, and verify the changes are saved and reflected when the note is viewed again.

**Implementation Tasks**:

- [ ] T012 [US2] Implement functionality to select and view existing notes in `src/components/NoteList.tsx` and `src/pages/HomePage.tsx`
- [ ] T013 [US2] Ensure edits to existing notes are saved and persisted in `src/components/NoteEditor.tsx` and `src/services/localStorageService.ts`

## Phase 5: User Story 3 - Delete an Existing Note (Priority: P2)

**Story Goal**: As a user, I want to delete notes I no longer need so I can keep my note list organized and clutter-free.

**Independent Test Criteria**: Create a note, initiate a delete action, confirm deletion, and verify the note is no longer present in the list.

**Implementation Tasks**:

- [ ] T014 [US3] Implement delete note functionality with confirmation prompt in `src/components/DeleteNoteDialog.tsx`
- [ ] T015 [US3] Remove deleted notes from the list and localStorage in `src/services/localStorageService.ts` and `src/pages/HomePage.tsx`

## Final Phase: Polish & Cross-Cutting Concerns

- [ ] T017.1 Implement basic error handling for localStorage operations in `src/services/localStorageService.ts`
- [ ] T017.2 Add handling for empty notes and potential data corruption scenarios

These tasks focus on refining the application, ensuring quality, and addressing non-functional requirements.

- [ ] T016 Refine UI/UX for optimal note-taking experience across all components, ensuring responsiveness and accessibility.
- [ ] T018 Write unit tests for `localStorageService.ts`, `noteUtils.ts`, and `useAutoSave.ts` in `tests/unit/`
- [ ] T019 Ensure all tests pass and code coverage meets requirements (minimum 80% for critical functionality, focusing on CRUD operations and auto-save).

## Dependencies & Non-Functional Requirements

The following outlines the recommended order of user story completion:

The following outlines the recommended order of user story completion:

1.  **User Story 1: Create a New Note** (P1) - Foundational for all other interactions.
2.  **User Story 2: View and Edit an Existing Note** (P1) - Depends on notes being creatable.
3.  **User Story 3: Delete an Existing Note** (P2) - Depends on notes being creatable and viewable.

## Parallel Execution Examples

Tasks marked with `[P]` can potentially be worked on in parallel, assuming no direct code dependencies.

-   **During Phase 3 (US1)**:
    *   `T007 [P] [US1] Implement NoteList component`
    *   `T008 [P] [US1] Implement NoteEditor component`

## Report Summary

-   **Total Task Count**: 19
-   **Task Count per User Story**:
    *   Setup: 4
    *   Foundational: 2
    *   User Story 1: 5
    *   User Story 2: 2
    *   User Story 3: 2
    *   Polish & Cross-Cutting Concerns: 4
-   **Parallel Opportunities Identified**: 2 (within US1)
-   **Independent Test Criteria for each story**:
    *   **US1**: Open app, create note, verify it appears in list.
    *   **US2**: Create note, select, view, edit, verify changes saved and reflected.
    *   **US3**: Create note, initiate delete, confirm, verify note removed.
-   **Suggested MVP Scope**: User Story 1 (Create a New Note) provides the core value and is independently testable.

**Format Validation**: All tasks follow the checklist format: `- [ ] [TaskID] [P?] [Story?] Description with file path`.