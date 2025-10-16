import { NextRequest } from "next/server";


export async function GET(_req:NextRequest,ctx:RouteContext<'/api/users/[id]'>){
  const id = ctx.params
  return Response.json({id})
}