export const user = {
    "id": "user_12345",
    "name": "John Doe",
    "email": "johndoe@example.com",
    "profilePicture": "https://images.unsplash.com/photo-1753625606793-47749a65e80f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDU5fHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D",
    "occupation": "Software Engineer",
    "createdAt": "2025-08-01T10:30:00Z",
    "todos": [
      {
        "id": "todo_001",
        "title": "Buy groceries",
        "description": "Milk, Bread, Eggs, Coffee",
        "isCompleted": false,
        "createdAt": "2025-08-01T11:00:00Z",
        "dueDate": "2025-08-05T18:00:00Z",
        "priority": "high",
        "tags": ["shopping", "errands"],
        "subTasks": [
          { "id": "sub_001", "title": "Buy milk", "isCompleted": false },
          { "id": "sub_002", "title": "Buy bread", "isCompleted": true },
          { "id": "sub_003", "title": "Buy eggs", "isCompleted": false }
        ]
      },
      {
        "id": "todo_002",
        "title": "Workout",
        "description": "Go to gym for strength training",
        "isCompleted": true,
        "createdAt": "2025-08-02T08:30:00Z",
        "dueDate": "2025-08-02T10:00:00Z",
        "priority": "medium",
        "tags": ["health"],
        "subTasks": []
      },
      {
        "id": "todo_003",
        "title": "Read a book",
        "description": "Continue reading 'Atomic Habits'",
        "isCompleted": false,
        "createdAt": "2025-08-03T14:00:00Z",
        "dueDate": null,
        "priority": "low",
        "tags": ["personal", "reading"],
        "subTasks": [
          { "id": "sub_004", "title": "Read chapter 5", "isCompleted": false },
          { "id": "sub_005", "title": "Highlight key points", "isCompleted": false }
        ]
      }
    ],
    "settings": {
      "theme": "dark",
      "notificationsEnabled": true,
      "language": "en"
    }
  }
  