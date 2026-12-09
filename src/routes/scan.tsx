import { createFileRoute } from '@tanstack/react-router'
import { ScanPage } from '../features/scan/ScanPage'

export const Route = createFileRoute('/scan')({ component: ScanPage })
