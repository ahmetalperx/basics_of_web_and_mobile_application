package com.example.exercise_05

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Checkbox
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.exercise_05.ui.theme.Exercise05Theme

// ---------------------------------------------------------------------------------------------- //

val task_item_color = Color(0xFFD8EBFA)

val task_item_completed_color = Color(0xFFE8ECEF)

val summary_header_color = Color(0xFFD0E4F7)

// ---------------------------------------------------------------------------------------------- //

class MainActivity : ComponentActivity() {

    // ---------------------------------------------------------------------------------------------- //

    override fun onCreate(saved_instance_state : Bundle?) {

        super.onCreate(saved_instance_state)

        enableEdgeToEdge()

        setContent {

            Exercise05Theme {

                Scaffold(modifier = Modifier.fillMaxSize()) { inner_padding ->

                    Box(modifier = Modifier.padding(inner_padding)) {

                        AppNavigation()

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

    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = summary_header_color)
    ) {

        Column(modifier = Modifier.padding(16.dp)) {

            Text(text = title, fontSize = 24.sp, fontWeight = FontWeight.Bold)

            Spacer(modifier = Modifier.height(4.dp))

            Text(text = "$remaining tasks left", fontSize = 14.sp, color = Color.DarkGray)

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
fun TaskItem(task : Task, on_click : () -> Unit, modifier : Modifier = Modifier) {

    val is_done = task.is_done.value

    val animated_card_color by animateColorAsState(
        targetValue = if (is_done) task_item_completed_color else task_item_color,
        animationSpec = tween(durationMillis = 400),
        label = "task_card_color"
    )

    Card(
        onClick = on_click,
        modifier = modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = animated_card_color)
    ) {

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {

            Checkbox(checked = is_done, onCheckedChange = { task.is_done.value = it })

            Spacer(modifier = Modifier.width(8.dp))

            Column {

                Text(
                    text = task.title,
                    fontSize = 16.sp,
                    fontWeight = FontWeight.Medium,
                    textDecoration = if (is_done) TextDecoration.LineThrough else TextDecoration.None
                )

                Text(text = task.due_date, fontSize = 13.sp, color = Color.Gray)

            }

        }

    }

}

// ---------------------------------------------------------------------------------------------- //

@Composable
fun TaskListScreen(tasks : List<Task>, on_task_click : (Task) -> Unit) {

    var query by rememberSaveable { mutableStateOf("") }

    val remaining_count = tasks.count { !it.is_done.value }

    val progress = (tasks.size - remaining_count).toFloat() / tasks.size

    val visible_tasks = tasks.filter { task -> task.title.contains(query.trim(), ignoreCase = true) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {

        Row(verticalAlignment = Alignment.CenterVertically) {

            Image(
                painter = painterResource(id = R.drawable.tasklist),
                contentDescription = "Task List Icon",
                modifier = Modifier.size(40.dp)
            )

            Spacer(modifier = Modifier.width(12.dp))

            Text(text = "My Tasks", fontSize = 28.sp, fontWeight = FontWeight.Bold)

        }

        TaskSummaryHeader(title = "Today", remaining = remaining_count, progress = progress)

        OutlinedTextField(
            value = query,
            onValueChange = { query = it },
            placeholder = { Text("Search tasks") },
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        LazyColumn(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {

            items(visible_tasks, key = { it.id }) { task ->

                TaskItem(
                    task = task,
                    on_click = { on_task_click(task) },
                    modifier = Modifier.animateItem()
                )

            }

        }

    }

}

// ---------------------------------------------------------------------------------------------- //

@Preview(showBackground = true)
@Composable
fun TaskListScreenPreview() {

    Exercise05Theme {

        TaskListScreen(
            tasks = create_tasks(),
            on_task_click = {}
        )

    }

}

// ---------------------------------------------------------------------------------------------- //
