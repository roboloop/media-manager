export class ExecCommandError extends Error {
  readonly args: string[];
  readonly status: number;
  readonly stderr: string;

  constructor(
    message: string,
    options: {
      args: string[];
      status: number;
      stderr: string;
    },
  ) {
    super(message);
    this.name = 'ExecCommandError';
    this.args = options.args;
    this.status = options.status;
    this.stderr = options.stderr;
  }
}
