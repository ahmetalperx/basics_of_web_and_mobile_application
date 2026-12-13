package com.example.tasklistextension

import androidx.compose.runtime.MutableState
import androidx.compose.runtime.mutableStateOf

// ---------------------------------------------------------------------------------------------- //

data class Task (
    val id : Int,
    val title : String,
    val due_date : String,
    val is_done : MutableState<Boolean> = mutableStateOf(false)
)

// ---------------------------------------------------------------------------------------------- //

fun create_tasks() : List<Task> {

    return listOf(
        Task(1, "Buy groceries", "Due: Tomorrow"),
        Task(2, "Finish Kotlin assignment", "Due: Today"),
        Task(3, "Read Jetpack Compose notes", "Due: Friday"),
        Task(4, "Push code to GitHub", "Due: Today"),
        Task(5, "Pay electricity bill", "Due: Saturday"),
        Task(6, "Call dentist for appointment", "Due: Monday"),
        Task(7, "Clean study desk", "Due: Today"),
        Task(8, "Review lecture slides", "Due: Wednesday"),
        Task(9, "Buy coffee beans", "Due: Tomorrow"),
        Task(10, "Prepare lab presentation", "Due: Thursday"),
        Task(11, "Update resume", "Due: Next Week"),
        Task(12, "Water the plants", "Due: Today"),
        Task(13, "Go for a 30-minute run", "Due: Tomorrow"),
        Task(14, "Reply to Erasmus email", "Due: Today"),
        Task(15, "Back up laptop files", "Due: Sunday"),
        Task(16, "Practice Compose LazyColumn", "Due: Wednesday"),
        Task(17, "Buy notebook and pens", "Due: Friday"),
        Task(18, "Book train ticket", "Due: Saturday"),
        Task(19, "Organize project folders", "Due: Tuesday"),
        Task(20, "Read chapter 4 of textbook", "Due: Next Week")
    )

}

// ---------------------------------------------------------------------------------------------- //
