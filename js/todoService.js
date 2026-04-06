let todos = [
    { id: 1, title: "Estudar Laravel", description: "", completed: false },
    { id: 2, title: "Estudar Express", description: "", completed: true },
    { id: 3, title: "Estudar FastAPI", description: "", completed: false }
];

const USE_MOCK = true;

export function getTodos() {
    if (USE_MOCK) {
        return Promise.resolve(todos);
    }
    //INTEGRAÇÃO FUTURA
}

export function createTodo(data) {
    if (USE_MOCK) {
        const newTodo = {
            id: Date.now(),
            ...data,
            completed: false
        };

        todos.push(newTodo);
        return Promise.resolve(newTodo);
    }
    //INTEGRAÇÃO FUTURA
}

export function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    todo.completed = !todo.completed;
    return Promise.resolve(todo);
}

export function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    return Promise.resolve();
}

export function getStats() {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;

    return Promise.resolve({ total, completed });
}