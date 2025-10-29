"use client";

import React, {useState} from 'react'
import {Textarea} from "@/components/ui/textarea";

export default function WordCounterPage() {
    const [text, setText] = useState("");

    const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
    const charCount = text.length;


    return (
        <main className="p-6">
            <h1 className="text-2xl font-bold mb-4">Word & Character Counter</h1>
            <Textarea
                className="w-full h-40 p-2 border rounded mb-4"
                placeholder="Type or paste text here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <div className="flex gap-6">
                <p><strong>Words:</strong> {wordCount}</p>
                <p><strong>Characters:</strong> {charCount}</p>
            </div>
        </main>
    )
}
