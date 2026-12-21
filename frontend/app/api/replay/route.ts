// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { apiReplay } from "@/lib/server";
import { handle } from "@/lib/route";
export async function GET() { return handle(async () => apiReplay()); }
