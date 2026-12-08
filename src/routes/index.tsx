import { createFileRoute } from "@tanstack/react-router";
import { Brief } from "@/components/brief";

export const Route = createFileRoute("/")({ component: Brief });
