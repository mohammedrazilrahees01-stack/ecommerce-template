import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { products } from "../data/products";

export default function Analytics() {
    const data = products.map(product => ({
        name: product.name,
        price: product.price,
    }));

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-6">
                Store Analytics
            </h1>

            <div className="w-full h-[300px]">
                <ResponsiveContainer>
                    <BarChart data={data}>
                        <XAxis dataKey="name" hide />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="price" fill="#facc15" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
