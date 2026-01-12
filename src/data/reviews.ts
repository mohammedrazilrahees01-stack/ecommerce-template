export type Review = {
    id: string;
    productId: string;
    author: string;
    rating: number;
    comment: string;
    verified: boolean;
};

export const reviews: Review[] = [
    {
        id: "r1",
        productId: "1",
        author: "Amit K",
        rating: 5,
        comment: "Excellent sound quality. Totally worth the price.",
        verified: true,
    },
    {
        id: "r2",
        productId: "1",
        author: "Sarah M",
        rating: 4,
        comment: "Comfortable but bass could be better.",
        verified: true,
    },
    {
        id: "r3",
        productId: "3",
        author: "Rohan P",
        rating: 5,
        comment: "Perfect keyboard for gaming and typing.",
        verified: true,
    },
    {
        id: "r4",
        productId: "8",
        author: "Daniel R",
        rating: 5,
        comment: "Noise cancellation is top notch!",
        verified: true,
    },
];
