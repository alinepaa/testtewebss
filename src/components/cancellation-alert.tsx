
'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { CalendarX2 } from "lucide-react";

interface CancellationAlertProps {
  profileName: string;
  refundAmount: number;
  onClose: () => void;
}

export function CancellationAlert({ profileName, refundAmount, onClose }: CancellationAlertProps) {
  return (
    <AlertDialog open={true} onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
            <div className="flex justify-center">
                 <div className="p-4 bg-destructive/10 rounded-full mb-4 border border-destructive/20">
                    <CalendarX2 className="h-10 w-10 text-destructive" />
                </div>
            </div>
          <AlertDialogTitle className="text-center text-2xl">Encontro Cancelado</AlertDialogTitle>
          <AlertDialogDescription className="text-center text-muted-foreground">
            Tivemos um imprevisto. O seu encontro com <strong>{profileName}</strong> foi cancelado.
            <br /><br />
            Não se preocupe, o valor de <strong>R$ {refundAmount.toFixed(2).replace('.',',')}</strong> foi totalmente reembolsado como saldo na sua conta. Você já pode usá-lo para agendar um novo encontro com qualquer outra modelo.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="sm:justify-center">
          <AlertDialogAction onClick={onClose} className="bg-destructive hover:bg-destructive/90">
            Entendi
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
