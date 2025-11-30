import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, MessageCircle } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

type CoachMode = "empatico" | "socratico" | "estratega";

export function SocratesChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Bienvenido. Soy Sócrates AI, tu coach de claridad mental. Estoy aquí para ayudarte a descubrir lo que realmente quieres. ¿Qué meta o situación te gustaría explorar hoy?",
    },
  ]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<CoachMode>("socratico");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const starterQuestions = [
    "¿Qué quiero lograr realmente?",
    "¿Qué me frena ahora mismo?",
    "¿Cómo sería mi vida ideal en 5 años?",
  ];

  // todo: remove mock functionality
  const mockResponses: Record<CoachMode, string[]> = {
    empatico: [
      "Entiendo perfectamente cómo te sientes. Es normal tener esas dudas. ¿Qué crees que te ayudaría a sentirte más seguro sobre esto?",
      "Gracias por compartir eso conmigo. Parece que estás en un momento importante. ¿Qué es lo que más te emociona de esta meta?",
    ],
    socratico: [
      "Interesante. Pero déjame preguntarte: ¿por qué eso es importante para ti? ¿Y por qué es importante esa razón?",
      "Has dicho algo revelador. Si lograras eso, ¿qué cambiaría realmente en tu vida? ¿Y si no lo logras, qué pasaría?",
    ],
    estratega: [
      "Bien, analicemos esto estratégicamente. ¿Cuál es el primer paso más pequeño que podrías dar mañana? ¿Y cuál sería el obstáculo más probable?",
      "Desde un punto de vista de ejecución, ¿tienes un plan definido? Si no, empecemos por el final: ¿cómo se ve el éxito?",
    ],
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    const responses = mockResponses[mode];
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: randomResponse,
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold md:text-3xl">
            Sócrates AI
          </h1>
          <p className="mt-1 text-muted-foreground">
            Tu coach estoico personal. Te hará las preguntas que no te atreves a hacerte.
          </p>
        </div>
        <div className="flex gap-2">
          {(["empatico", "socratico", "estratega"] as CoachMode[]).map((m) => (
            <Badge
              key={m}
              variant={mode === m ? "default" : "outline"}
              className="cursor-pointer capitalize"
              onClick={() => setMode(m)}
              data-testid={`badge-mode-${m}`}
            >
              {m === "empatico" && "Empático"}
              {m === "socratico" && "Socrático"}
              {m === "estratega" && "Estratega"}
            </Badge>
          ))}
        </div>
      </div>

      <Card className="flex flex-1 flex-col overflow-hidden">
        <CardContent className="flex flex-1 flex-col p-4">
          <div className="flex-1 space-y-4 overflow-y-auto pb-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarFallback>
                    {message.role === "user" ? "TU" : "S"}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3">
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarFallback>S</AvatarFallback>
                </Avatar>
                <div className="rounded-lg bg-muted p-3">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:0.1s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:0.2s]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {starterQuestions.map((question) => (
                <Button
                  key={question}
                  variant="outline"
                  size="sm"
                  onClick={() => setInput(question)}
                  className="text-xs"
                  data-testid={`button-starter-${question.slice(0, 10)}`}
                >
                  <MessageCircle className="mr-1 h-3 w-3" />
                  {question}
                </Button>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            <Textarea
              placeholder="Escribe tu mensaje..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={2}
              className="resize-none"
              data-testid="textarea-chat-input"
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              size="icon"
              className="h-auto"
              data-testid="button-send"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
