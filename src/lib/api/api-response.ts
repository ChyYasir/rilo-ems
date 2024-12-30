type ApiResponseData<T> = {
  success: boolean;
  message?: string;
  data?: T;
  errors?: string[];
};

export class ApiResponse<T = any> {
  public success: boolean;
  public message?: string;
  public data?: T;
  public errors?: string[];

  private constructor(options: ApiResponseData<T>) {
    this.success = options.success;
    this.message = options.message;
    this.data = options.data;
    this.errors = options.errors;
  }

  static success<T>(data?: T, message: string = "Success") {
    return new ApiResponse<T>({
      success: true,
      message,
      data,
    });
  }

  static error(message: string, errors?: string[]) {
    return new ApiResponse({
      success: false,
      message,
      errors,
    });
  }
}
