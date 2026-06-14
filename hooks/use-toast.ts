import { toast } from 'sonner'

export function useToast() {
  return {
    toast: (params: { title?: string; description?: string; variant?: 'default' | 'destructive' }) => {
      if (params.variant === 'destructive') {
        toast.error(params.title, { description: params.description })
      } else {
        toast.success(params.title, { description: params.description })
      }
    },
  }
}
