"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const methodsData = [
    {
        id: "M001",
        name: "HPLC ile Kahvede Kafein Tayini",
        method: "HPLC-UV",
        validationDate: "2023-03-15",
        personnel: ["Dr. Ahmet Yılmaz", "Ayşe Demir"],
        status: "Active"
    },
    {
        id: "M002",
        name: "Süt ve Süt Ürünlerinde Aflatoksin M1",
        method: "HPLC-FLD",
        validationDate: "2023-06-20",
        personnel: ["Mehmet Kaya"],
        status: "Active"
    },
    {
        id: "M003",
        name: "İçme Sularında Ağır Metal Analizi",
        method: "ICP-MS",
        validationDate: "2023-09-10",
        personnel: ["Dr. Ahmet Yılmaz", "Canan Çelik"],
        status: "Pending"
    },
    {
        id: "M004",
        name: "Balda Pestisit Kalıntısı",
        method: "GC-MS/MS",
        validationDate: "2023-11-05",
        personnel: ["Ayşe Demir", "Burak Yıldız"],
        status: "Active"
    },
];

export default function MethodsPage() {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState("");

    const filteredMethods = methodsData.filter(method =>
        method.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        method.method.toLowerCase().includes(searchTerm.toLowerCase()) ||
        method.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        method.personnel.some(p => p.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Metotlar</h1>
                    <p className="text-slate-500">Laboratuvar analiz metotları ve validasyon durumları.</p>
                </div>
                <div className="relative w-full sm:w-72">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-slate-500" />
                    <Input
                        placeholder="Metot ara..."
                        className="pl-8 bg-white"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <Card className="border-slate-200 shadow-sm">
                <CardHeader>
                    <CardTitle>Analiz Metot Listesi</CardTitle>
                    <CardDescription>Sistemde kayıtlı tüm analiz metotları.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Analiz Adı</TableHead>
                                <TableHead>Metot</TableHead>
                                <TableHead>Validasyon Tarihi</TableHead>
                                <TableHead>Yetkili Kişiler</TableHead>
                                <TableHead className="text-right">Durum</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredMethods.length > 0 ? (
                                filteredMethods.map((method) => (
                                    <TableRow
                                        key={method.id}
                                        className="cursor-pointer hover:bg-slate-50 transition-colors"
                                        onClick={() => router.push(`/validations/${method.id}`)}
                                    >
                                        <TableCell className="font-medium">
                                            <div>{method.name}</div>
                                            <div className="text-xs text-slate-500">{method.id}</div>
                                        </TableCell>
                                        <TableCell>{method.method}</TableCell>
                                        <TableCell>{method.validationDate}</TableCell>
                                        <TableCell>
                                            <div className="flex flex-wrap gap-1">
                                                {method.personnel.map((person, index) => (
                                                    <Badge key={index} variant="secondary" className="text-xs bg-slate-100 text-slate-600 hover:bg-slate-200">
                                                        {person}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Badge
                                                variant="outline"
                                                className={
                                                    method.status === "Active"
                                                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                                        : "bg-amber-50 text-amber-700 border-amber-200"
                                                }
                                            >
                                                {method.status === "Active" ? "Aktif" : "Beklemede"}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-24 text-center">
                                        Sonuç bulunamadı.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
