"use client"

import { useUsername } from "@/hooks/use-username"
import { client } from "@/lib/client"
import { useMutation } from "@tanstack/react-query"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"

function Lobby() {
  const { username } = useUsername()
  const router = useRouter()
  const searchParams = useSearchParams()

  const [mounted, setMounted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [destroyed, setDestroyed] = useState(false)

  useEffect(() => {
    setMounted(true)
    const err = searchParams.get("error")
    const dest = searchParams.get("destroyed")
    if (err) setError(err)
    if (dest) setDestroyed(true)
  }, [searchParams])

  const { mutate: createRoom, isPending } = useMutation({
    mutationFn: async () => {
      // ✅ FIX: Added '.api' to match the backend structure
      const res = await client.api.room.create.post()
      return res.data 
    },
    onSuccess: (data) => {
      if (data?.roomId) {
        router.push(`/room/${data.roomId}`)
      }
    },
  })

  if (!mounted) return null

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-md">
          <div className="space-y-5">
            <div className="space-y-2">
              {destroyed && (
                <div className="bg-red-950 border border-red-900 p-4 text-center">
                  <p className="text-red-500 text-sm font-bold">Room destroyed</p>
                  <p className="text-zinc-500 text-xs mt-1">
                    All messages were permanently deleted.
                  </p>
                </div>
              )}

              {error === "room-not-found" && (
                <div className="bg-red-950 border border-red-900 p-4 text-center">
                  <p className="text-red-500 text-sm font-bold">ROOM NOT FOUND</p>
                  <p className="text-zinc-500 text-xs mt-1">
                    This room may have expired or never existed.
                  </p>
                </div>
              )}

              {error === "room-full" && (
                <div className="bg-red-950 border border-red-900 p-4 text-center">
                  <p className="text-red-500 text-sm font-bold">ROOM FULL</p>
                  <p className="text-zinc-500 text-xs mt-1">
                    This room is at maximum capacity.
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-2 text-center">
              <h1 className="text-2xl font-bold tracking-tight text-green-500">
                {">"}priv_chat
              </h1>
              <p className="text-zinc-500 text-sm">
                A private, self-destructing chat room.
              </p>
            </div>

            <div className="space-y-2">
              <label className="flex items-center text-zinc-500">
                Your Identity
              </label>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-zinc-950 border border-zinc-800 p-3 text-sm text-zinc-400 font-mono">
                  {username}
                </div>
              </div>
            </div>

            <button
              disabled={isPending}
              onClick={() => createRoom()}
              className="w-full bg-zinc-100 text-black p-3 text-sm font-bold hover:bg-zinc-50 hover:text-black transition-colors mt-2 cursor-pointer disabled:opacity-50"
            >
              {isPending ? "CREATING..." : "CREATE SECURE ROOM"}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

// ✅ CRITICAL: This default export is what Next.js looks for!
export default function Page() {
  return (
    <Suspense>
      <Lobby />
    </Suspense>
  )
}