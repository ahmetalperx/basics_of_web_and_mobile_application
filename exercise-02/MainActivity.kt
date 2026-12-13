package com.example.tasklistscreen

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.material3.Card
import androidx.compose.material3.Checkbox
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.tasklistscreen.ui.theme.TaskListScreenTheme

// ---------------------------------------------------------------------------------------------- //

class MainActivity : ComponentActivity() {

    // ---------------------------------------------------------------------------------------------- //

    override fun onCreate(saved_instance_state : Bundle?) {

        super.onCreate(saved_instance_state)

        enableEdgeToEdge()

        setContent {

            TaskListScreenTheme {

                Scaffold(modifier = Modifier.fillMaxSize()) { inner_padding ->

                    Box(modifier = Modifier.padding(inner_padding)) {

                        TaskListScreen()

                    }

                }

            }

        }

    }

    // ---------------------------------------------------------------------------------------------- //

}

// ---------------------------------------------------------------------------------------------- //

@Composable
fun TaskSummaryHeader(title : String, remaining : Int, progress : Float) {

    Card(modifier = Modifier.fillMaxWidth()) {

        Column(modifier = Modifier.padding(16.dp)) {

            Text(text = title, fontSize = 24.sp, fontWeight = FontWeight.Bold)

            Spacer(modifier = Modifier.height(4.dp))

            Text(text = "$remaining tasks left", fontSize = 14.sp, color = Color.Gray)

            Spacer(modifier = Modifier.height(12.dp))

            LinearProgressIndicator(
                progress = { progress },
                modifier = Modifier.fillMaxWidth(),
                gapSize = 0.dp,
                drawStopIndicator = {}
            )

        }

    }

}

// ---------------------------------------------------------------------------------------------- //

@Composable
fun TaskItem(title : String, due_date : String, is_completed : Boolean) {

    Card(modifier = Modifier.fillMaxWidth()) {

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {

            Checkbox(checked = is_completed, onCheckedChange = {})

            Spacer(modifier = Modifier.width(8.dp))

            Column {

                Text(
                    text = title,
                    fontSize = 16.sp,
                    fontWeight = FontWeight.Medium,
                    textDecoration = if (is_completed) TextDecoration.LineThrough else TextDecoration.None
                )

                Text(text = due_date, fontSize = 13.sp, color = Color.Gray)

            }

        }

    }

}

// ---------------------------------------------------------------------------------------------- //

@Composable
fun TaskListScreen() {

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {

        TaskSummaryHeader(title = "Today", remaining = 2, progress = 0.5f)

        TaskItem(title = "Buy groceries", due_date = "Due: Tomorrow", is_completed = false)

        TaskItem(title = "Finish Kotlin assignment", due_date = "Due: Today", is_completed = true)

        TaskItem(title = "Read Jetpack Compose notes", due_date = "Due: Friday", is_completed = false)

        TaskItem(title = "Push code to GitHub", due_date = "Due: Today", is_completed = true)

    }

}

// ---------------------------------------------------------------------------------------------- //

@Preview(showBackground = true)
@Composable
fun TaskListScreenPreview() {

    TaskListScreenTheme {

        TaskListScreen()

    }

}

// ---------------------------------------------------------------------------------------------- //
