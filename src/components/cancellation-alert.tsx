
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
  onClose: () => void;
}

export function CancellationAlert({ profileName, onClose }: CancellationAlertProps) {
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
            Tivemos um imprevisto. O seu encontro de hoje com <strong>{profileName}</strong> foi cancelado.
            <br />
            Não se preocupe, o valor foi totalmente reembolsado e já está disponível para você agendar um novo encontro.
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
