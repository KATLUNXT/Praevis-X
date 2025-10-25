"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { useAppStore, Message, AnalysisData } from "@/store/use-app-store"
import Orb from "@/components/orb"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Send, TrendingUp, AlertTriangle, Lightbulb, Volume2, BarChart, TestTube2, Users, RefreshCw } from "lucide-react"
import GoogleTrendsChart from "@/components/GoogleTrendsChart"
import MonteCarloChart from "@/components/MonteCarloChart"

// New Component for rendering the analysis "attachment"
const AnalysisCard = ({ analysis }: { analysis: AnalysisData }) => (
    <div className="space-y-4 mt-4 p-4 bg-black/20 rounded-lg border border-white/10">
        <div className="grid md:grid-cols-2 gap-4">
            <Card className="p-4 bg-card/50"><div className="space-y-1"><div className="flex items-center gap-2 text-sm text-muted-foreground"><TrendingUp className="h-4 w-4" />MRS Score</div><div className="text-3xl font-bold text-primary">{analysis.mrs_score}%</div></div></Card>
            <Card className="p-4 bg-card/50"><div className="space-y-1"><div className="flex items-center gap-2 text-sm text-muted-foreground"><AlertTriangle className="h-4 w-4" />Risk Index</div><div className="text-3xl font-bold text-destructive">{analysis.risk_index}%</div></div></Card>
        </div>
        <Card className="p-4 bg-card/50"><h3 className="text-md font-semibold mb-2 flex items-center gap-2"><BarChart className="h-5 w-5 text-primary"/>Market Interest</h3><GoogleTrendsChart data={analysis.google_trend} /></Card>
        <Card className="p-4 bg-card/50"><h3 className="text-md font-semibold mb-2 flex items-center gap-2"><TestTube2 className="h-5 w-5 text-primary"/>Risk Simulation</h3><MonteCarloChart data={analysis.monte_carlo_points} /></Card>
        <Card className="p-4 bg-card/50">
            <h3 className="text-md font-semibold mb-3 flex items-center gap-2"><Users className="h-5 w-5 text-primary"/>Behavioral Twins</h3>
            <div className="grid grid-cols-1 gap-4">
                {analysis.behavioral_twins.map((twin, idx) => (
                <div key={idx} className="flex items-center gap-3"><Image src={idx % 2 === 0 ? '/avatar-female.png' : '/avatar-male.png'} alt="Avatar" width={48} height={48} className="rounded-full border-2 border-primary/50 w-12 h-12" /><div><h4 className="font-bold text-white">{twin.name}</h4><p className="text-xs text-muted-foreground">{twin.description}</p></div></div>
                ))}
            </div>
        </Card>
        <Card className="p-4 bg-card/50"><h3 className="text-md font-semibold mb-3">Key Pain Points</h3><ul className="space-y-1 list-disc list-inside text-sm">{analysis.pain_points.map((point, idx) => (<li key={idx} className="text-muted-foreground">{point}</li>))}</ul></Card>
    </div>
);

// Main Chat Component
export default function AnalyzePage() {
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const { messages, isLoading, sendMessage, resetChat } = useAppStore();
    const [input, setInput] = useState('');

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim() && !isLoading) {
            sendMessage(input);
            setInput('');
        }
    };

    return (
        <div className="min-h-screen bg-background relative flex flex-col overflow-hidden">
            <div className="fixed inset-0 flex items-center justify-center pointer-events-none"><div className="w-[800px] h-[800px] opacity-30"><Orb hue={260} forceHoverState={isLoading} /></div></div>
            
            <header className="relative z-10 p-4 flex justify-between items-center backdrop-blur-sm bg-background/50 border-b border-white/10">
                <div className="text-center">
                    <h1 className="text-xl font-bold">Praevis X</h1>
                    <p className="text-xs text-muted-foreground">Your AI Startup Strategist</p>
                </div>
                <Button variant="ghost" size="icon" onClick={resetChat} title="Reset Conversation">
                    <RefreshCw className="h-5 w-5"/>
                </Button>
            </header>

            <main className="relative z-10 flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'assistant' && <Image src="/logo.png" alt="Praevis X" width={40} height={40} className="w-10 h-10 rounded-full bg-primary/20 p-1 self-start" />}
                        <div className={`max-w-xl p-4 rounded-2xl ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card/80 border border-white/10'}`}>
                            {msg.isLoading ? (
                                <div className="flex items-center gap-2"><div className="h-2 w-2 bg-primary rounded-full animate-pulse"></div><div className="h-2 w-2 bg-primary rounded-full animate-pulse delay-75"></div><div className="h-2 w-2 bg-primary rounded-full animate-pulse delay-150"></div></div>
                            ) : (
                                <p className="whitespace-pre-wrap">{msg.content}</p>
                            )}
                            {msg.analysis && <AnalysisCard analysis={msg.analysis} />}
                        </div>
                    </div>
                ))}
                 <div ref={messagesEndRef} />
            </main>

            <footer className="relative z-10 p-4 backdrop-blur-sm bg-background/50 border-t border-white/10">
                <form onSubmit={handleSendMessage} className="max-w-xl mx-auto flex gap-2">
                    <Textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Describe your idea or ask a follow-up question..."
                        className="min-h-[40px] resize-none"
                        disabled={isLoading}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                handleSendMessage(e);
                            }
                        }}
                    />
                    <Button type="submit" disabled={isLoading || !input.trim()} size="icon" className="h-full">
                        <Send className="h-5 w-5" />
                    </Button>
                </form>
            </footer>
        </div>
    );
}