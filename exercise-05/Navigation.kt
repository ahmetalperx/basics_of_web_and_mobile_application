package com.example.exercise_05

import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController

// ---------------------------------------------------------------------------------------------- //

@Composable
fun AppNavigation() {

    val nav_controller = rememberNavController()

    val tasks = remember { create_tasks() }

    NavHost(navController = nav_controller, startDestination = "list") {

        composable("list") {

            TaskListScreen(
                tasks = tasks,
                on_task_click = { task ->

                    nav_controller.navigate("details/${task.id}") {

                        launchSingleTop = true

                    }

                }
            )

        }

        composable("details/{taskId}") { entry ->

            val task_id = entry.arguments?.getString("taskId")?.toIntOrNull()

            val selected_task = tasks.firstOrNull { it.id == task_id }

            if (selected_task != null) {

                TaskDetailsScreen(
                    task = selected_task,
                    on_back = { nav_controller.popBackStack() }
                )

            }

        }

    }

}

// ---------------------------------------------------------------------------------------------- //
