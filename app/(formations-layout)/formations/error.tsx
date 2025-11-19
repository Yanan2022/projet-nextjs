"use client"

import { Alert, AlertTitle } from '@/components/ui/alert'
import { TriangleAlert } from 'lucide-react'
import React from 'react'

export default function Error() {
  return (
    <Alert>
      <TriangleAlert size={16} />
      <AlertTitle>Une erreur est survenue lors du chargement de la formation.</AlertTitle>
    </Alert>
  )
}
