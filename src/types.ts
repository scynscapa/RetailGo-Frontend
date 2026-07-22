export type User = {
    ID: string;
    CreatedAt: string;
    UpdatedAt: string;
    AccessLevel: number;
    FirstName: string;
    LastName: string;
    Active: boolean;
    UserName: string;
}

export type Item = {
    upc: string;
    itemName: string;
    itemDesc: string;
    itemRetail: number;
    itemCost: number;
    itemPicture: string;
}
