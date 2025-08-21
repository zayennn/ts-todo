interface Todo {
    id: number,
    task: string,
    done: boolean
}

let todos: Todo[] = []

function addTodo(task: string): void {
    const newTodo: Todo = {
        id: todos.length + 1,
        task, 
        done: false
    }

    todos.push(newTodo)
    console.log(`✅ todo ${task} berhasil ditambahkan!`)
}

function showTodos(): void {
    console.log("\n  📝 Datar todo :")
    todos.forEach((todo) => {
        console.log(
            `${todo.id}, ${todo.task}, ${todo.done}`

        )
    })
}

function completeTodo(id: number): void {
    const todo = todos.find((t) => t.id === id)
    if ( todo ) {
        todo.done = true
        console.log(`✅ todo ${todo.task} selesai!`)
    } else {
        console.log(`❌ todo dengan id ${id} tidak ditemukan!`)
    }
}

addTodo("belajar typescript")
addTodo("belajar javascript")
addTodo("belajar react")
showTodos()
completeTodo(2)
showTodos()