// 會員資料
export interface Member {
    id: string;
    name: string;
    email: string;
    phone: string;
    status: "active" | "inactive" | "suspended";
    createAt: string;
    updateAt: string;
}

// 商品資料
export interface Product {
    id: string;
    name: string;
    desciption: string;
    price: number; 
    stock: number;
    status: "published" | "draft" | "archived";
    category?: string;
    images?: string[];
    createAt: string;
    updateAt: string;
}

// 儀表板統計資料
export interface DashboardState {
    totalProducts: number;
    pulishedProducts: number;
    totalMembers: number;
    activeMembers: number;
    totalRevenue?: number;
}

// AI Agent 訊息
export interface ChatMessage {
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: string;
}