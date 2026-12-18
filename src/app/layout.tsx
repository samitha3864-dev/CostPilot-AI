import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'CostPilot AI — LLM Cost Optimizer',description:'Understand and optimize your monthly LLM API spend.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
