export class OrderError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'OrderError';
  }
}

export class OrderNotFoundError extends OrderError {
  constructor(id: string) {
    super(`Order with ID ${id} not found`);
    this.name = 'OrderNotFoundError';
  }
}

export class OrderConflictError extends OrderError {
  constructor(id: string) {
    super(`Order with ID ${id} already exists`);
    this.name = 'OrderConflictError';
  }
}

export class OrderVersionMismatchError extends OrderError {
  constructor(id: string, expectedVersion: number, actualVersion: number) {
    super(
      `Order with ID ${id} has a version mismatch. Expected version: ${expectedVersion}, actual version: ${actualVersion}`
    );
    this.name = 'OrderVersionMismatchError';
  }
}

export class OrderDeletionError extends OrderError {
  constructor(id: string, reason: string) {
    super(`Failed to delete order with ID ${id}. Reason: ${reason}`);
    this.name = 'OrderDeletionError';
  }
}