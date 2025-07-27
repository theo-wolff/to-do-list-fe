export interface Task {
    id?: number;
    title?: string;
    done?: boolean;
}

export interface Tasks {
    tasks: Task[];
}