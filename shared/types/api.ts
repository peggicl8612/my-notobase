// api 定義格式
export interface ApiResponse<T> {
    success: boolean
    message?: string
    data?: T | null
}

// 錯誤響應類型
export interface ApiErrorResponse {
    success: false
    message: string
    error?: string
}