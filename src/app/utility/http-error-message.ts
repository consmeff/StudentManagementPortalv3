import { HttpErrorResponse } from '@angular/common/http';
import { HTTP_ERROR_MESSAGE_KEYS, HTTP_FIELD_ERRORS_KEY } from '../constants/http-error.constants';

export function resolveHttpErrorMessage(error: unknown, fallbackMessage: string): string {
  if (!(error instanceof HttpErrorResponse)) {
    return fallbackMessage;
  }
  const errorBody = toRecord(error.error);
  return readErrorMessage(errorBody) ?? readFirstFieldError(errorBody) ?? fallbackMessage;
}

function readFirstFieldError(source: Record<string, unknown>): string | null {
  const fieldErrors = Object.values(toRecord(source[HTTP_FIELD_ERRORS_KEY]));
  return findFirstText(fieldErrors);
}

function readErrorMessage(source: Record<string, unknown>): string | null {
  return findFirstText(HTTP_ERROR_MESSAGE_KEYS.map((key) => source[key]));
}

function findFirstText(values: ReadonlyArray<unknown>): string | null {
  return values.map(readFirstText).find((message): message is string => message !== null) ?? null;
}

function readFirstText(value: unknown): string | null {
  const candidate = Array.isArray(value) ? value[0] : value;
  if (typeof candidate !== 'string') {
    return null;
  }
  return candidate.trim() || null;
}

function toRecord(value: unknown): Record<string, unknown> {
  const isPlainRecord = value !== null && typeof value === 'object' && !Array.isArray(value);
  return isPlainRecord ? (value as Record<string, unknown>) : {};
}
