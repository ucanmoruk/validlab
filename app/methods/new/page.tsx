import { MethodDefinitionWizard } from "@/components/validation/MethodDefinitionWizard";

export default function NewMethodPage() {
    return (
        <div className="container mx-auto py-10">
            <div className="mb-8 space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-slate-800">Yeni Metot Validasyonu</h1>
                <p className="text-slate-500">
                    ISO 17025 gerekliliklerine göre yeni bir validasyon veya verifikasyon çalışması yapılandırın.
                </p>
            </div>
            <MethodDefinitionWizard />
        </div>
    );
}
