// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { apiStatus } from "@/lib/server";
import { handle, net } from "@/lib/route";
export async function GET(req: Request) { return handle(() => apiStatus(net(req))); }
