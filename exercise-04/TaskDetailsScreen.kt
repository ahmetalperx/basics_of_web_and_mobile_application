package com.example.exercise_04

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.exercise_04.ui.theme.Exercise04Theme

// ---------------------------------------------------------------------------------------------- //

@Composable
fun TaskDetailsScreen(task : Task, on_back : () -> Unit) {

    val status_text = if (task.is_done.value) "Done" else "Not done"

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
    ) {

        Text(text = "Task Details", fontSize = 28.sp, fontWeight = FontWeight.Bold)

        Spacer(modifier = Modifier.height(20.dp))

        Text(text = task.title, fontSize = 20.sp, fontWeight = FontWeight.SemiBold)

        Spacer(modifier = Modifier.height(10.dp))

        Text(text = task.due_date, fontSize = 15.sp, color = Color.DarkGray)

        Spacer(modifier = Modifier.height(6.dp))

        Text(text = "Status: $status_text", fontSize = 15.sp, color = Color.DarkGray)

        Spacer(modifier = Modifier.height(6.dp))

        Text(text = "Task ID: ${task.id}", fontSize = 15.sp, color = Color.DarkGray)

        Spacer(modifier = Modifier.weight(1f))

        Button(
            onClick = on_back,
            modifier = Modifier.fillMaxWidth()
        ) {

            Text(text = "Back")

        }

    }

}

// ---------------------------------------------------------------------------------------------- //

@Preview(showBackground = true)
@Composable
fun TaskDetailsScreenPreview() {

    Exercise04Theme {

        TaskDetailsScreen(
            task = Task(3, "Call the dentist", "Due: Next week"),
            on_back = {}
        )

    }

}

// ---------------------------------------------------------------------------------------------- //
