import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Mark a Taskade task as complete. A recurring task moves to its next due date instead, and recurred reports which happened. */
    "taskade.complete_task": {
      input: {
        /**
         * Taskade project ID, as returned by list_projects.
         * @minLength 1
         */
        projectId: string;
        /**
         * Taskade task ID, as returned by list_tasks.
         * @minLength 1
         */
        taskId: string;
      };
      output: {
        /** The completed task. */
        task: {
          /** Task ID. */
          id: string;
          /** Task text. */
          text?: string;
          /** Whether the task is complete. */
          completed?: boolean;
          /** True when the task recurred to its next date instead of being completed. */
          recurred: boolean;
          [key: string]: unknown;
        };
      };
    };
    /** Create a Taskade project in a workspace from Markdown content. */
    "taskade.create_project": {
      input: {
        /**
         * Taskade workspace ID, as returned by list_workspaces.
         * @minLength 1
         */
        workspaceId: string;
        /**
         * Markdown content of the new project.
         * @minLength 1
         */
        content: string;
        /** View the project opens in; defaults to list. */
        view?: "list" | "table" | "board" | "calendar" | "mindmap";
      };
      output: {
        /** The created project. */
        project: {
          /** Project ID. */
          id: string;
          /** Project name. */
          name?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Create a task in a Taskade project, at the start or end of the project or next to or inside an existing task. */
    "taskade.create_task": {
      input: {
        /**
         * Taskade project ID, as returned by list_projects.
         * @minLength 1
         */
        projectId: string;
        /**
         * Task text.
         * @minLength 1
         * @maxLength 2000
         */
        content: string;
        /** Format of the task text; defaults to text/markdown. */
        contentType?: "text/markdown" | "text/plain";
        /**
         * Existing task to place the new task relative to. Leave it out to place the task at the project root.
         * @minLength 1
         */
        taskId?: string;
        /** Where to put the task; defaults to beforeend. Without taskId, afterbegin is the start and beforeend the end of the project. With taskId, beforebegin and afterend place it before or after that task, and afterbegin and beforeend place it as the first or last subtask. */
        placement?: "beforebegin" | "afterbegin" | "beforeend" | "afterend";
      };
      output: {
        /** A Taskade task. */
        task: {
          /** Task ID. */
          id: string;
          /** Task text. */
          text?: string;
          /** ID of the parent task, when the task is a subtask. */
          parentId?: string;
          /** Whether the task is complete. */
          completed?: boolean;
          [key: string]: unknown;
        };
      };
    };
    /** Get one Taskade project by ID. */
    "taskade.get_project": {
      input: {
        /**
         * Taskade project ID, as returned by list_projects.
         * @minLength 1
         */
        projectId: string;
      };
      output: {
        /** A Taskade project. */
        project: {
          /** Project ID. */
          id: string;
          /** Project name. */
          name?: string;
          /** Whether the project itself is marked complete. */
          completed?: boolean;
          /** Whether the project is archived. */
          archived?: boolean;
          /** Tag names on the project. */
          tags?: Array<string>;
          [key: string]: unknown;
        };
      };
    };
    /** List the AI agents in a Taskade workspace. */
    "taskade.list_agents": {
      input: {
        /**
         * Taskade workspace ID, as returned by list_workspaces.
         * @minLength 1
         */
        workspaceId: string;
      };
      output: {
        /** Agents in the workspace. */
        agents: Array<{
          /** Agent ID. */
          id: string;
          /** Agent name. */
          name: string;
          /** Agent description. */
          description?: string;
          /** Tools the agent can use, keyed by tool name, with a short description of each. */
          tools?: Record<string, string>;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the projects in a Taskade workspace. Archived projects are left out. */
    "taskade.list_projects": {
      input: {
        /**
         * Taskade workspace ID, as returned by list_workspaces.
         * @minLength 1
         */
        workspaceId: string;
        /** Set false to list only projects that are not marked complete, or true for only completed ones. Leave it out to list both. */
        completed?: boolean;
      };
      output: {
        /** Projects in the workspace. */
        projects: Array<{
          /** Project ID. */
          id: string;
          /** Project name. */
          name?: string;
          /** Whether the project itself is marked complete. */
          completed?: boolean;
          /** Whether the project is archived. */
          archived?: boolean;
          /** Tag names on the project. */
          tags?: Array<string>;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the tasks in a Taskade project. */
    "taskade.list_tasks": {
      input: {
        /**
         * Taskade project ID, as returned by list_projects.
         * @minLength 1
         */
        projectId: string;
        /**
         * Maximum number of tasks to return; defaults to 100.
         * @minimum 1
         * @maximum 1000
         */
        limit?: number;
        /**
         * Return the tasks after this task ID. Pass the last task ID of a page to get the next page.
         * @minLength 1
         */
        after?: string;
        /** Set false to list only open tasks, or true for only completed ones. Leave it out to list both. */
        completed?: boolean;
      };
      output: {
        /** Tasks in the project. */
        tasks: Array<{
          /** Task ID. */
          id: string;
          /** Task text. */
          text?: string;
          /** ID of the parent task, when the task is a subtask. */
          parentId?: string;
          /** Whether the task is complete. */
          completed?: boolean;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the Taskade workspaces the connected account can access. */
    "taskade.list_workspaces": {
      input: Record<string, never>;
      output: {
        /** Workspaces visible to the connected account. */
        workspaces: Array<{
          /** Workspace ID. */
          id?: string;
          /** Workspace name. */
          name?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** Send a prompt to a Taskade AI agent and return its reply. */
    "taskade.prompt_agent": {
      input: {
        /**
         * Taskade workspace ID, as returned by list_workspaces.
         * @minLength 1
         */
        workspaceId: string;
        /**
         * Taskade agent ID, as returned by list_agents.
         * @minLength 1
         */
        agentId: string;
        /**
         * The prompt to send to the agent.
         * @minLength 1
         */
        prompt: string;
      };
      output: {
        /** The agent reply. */
        summary: string;
      };
    };
    /** Replace the text of a Taskade task. */
    "taskade.update_task": {
      input: {
        /**
         * Taskade project ID, as returned by list_projects.
         * @minLength 1
         */
        projectId: string;
        /**
         * Taskade task ID, as returned by list_tasks.
         * @minLength 1
         */
        taskId: string;
        /**
         * New task text on one line.
         * @minLength 1
         * @maxLength 2000
         * @pattern ^[^\r\n]*$
         */
        content: string;
        /** Format of the task text; defaults to text/markdown. */
        contentType?: "text/markdown" | "text/plain";
      };
      output: {
        /** A Taskade task. */
        task: {
          /** Task ID. */
          id: string;
          /** Task text. */
          text?: string;
          /** ID of the parent task, when the task is a subtask. */
          parentId?: string;
          /** Whether the task is complete. */
          completed?: boolean;
          [key: string]: unknown;
        };
      };
    };
  }
}
