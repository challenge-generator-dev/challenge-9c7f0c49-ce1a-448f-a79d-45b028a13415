import { ExceptionFilter, Catch, ArgumentsHost, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { OrderError as OrderValidationError, OrderNotFoundError, OrderConflictError, OrderError as OrderNotDeletableError, OrderError as OrderStorageError, OrderError as OrderUnavailableError } from '../../../domain/orders/order-errors';

@Catch(
  OrderValidationError,
  OrderNotFoundError,
  OrderConflictError,
  OrderNotDeletableError,
  OrderStorageError,
  OrderUnavailableError,
)
export class OrderErrorFilter implements ExceptionFilter {
  catch(exception: Error, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let statusCode: HttpStatus;
    let message: string;

    if (exception instanceof OrderValidationError) {
      statusCode = HttpStatus.BAD_REQUEST;
      message = exception.message;
    } else if (exception instanceof OrderNotFoundError) {
      statusCode = HttpStatus.NOT_FOUND;
      message = exception.message;
    } else if (exception instanceof OrderConflictError || exception instanceof OrderNotDeletableError) {
      statusCode = HttpStatus.CONFLICT;
      message = exception.message;
    } else if (exception instanceof OrderStorageError || exception instanceof OrderUnavailableError) {
      statusCode = HttpStatus.SERVICE_UNAVAILABLE;
      message = 'Service unavailable';
    } else {
      statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Internal server error';
    }

    response.status(statusCode).json({
      statusCode,
      message,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}