import type { ReactNode } from "react"
import Lightbox from "../components/Lightbox"

export const learningRustTheHardWay: { title: string; date: string; lines: ReactNode[] } = {
	title: "Learning Rust the Hard Way",
	date: "2025-12-04",
	lines: [
		<span key="fm1" className="text-comment">
			---
		</span>,
		<span key="fm2" className="text-comment">
			title: "Learning Rust the Hard Way"
		</span>,
		<span key="fm3" className="text-comment">
			date: "2025-12-04"
		</span>,
		<span key="fm4" className="text-comment">
			---
		</span>,
		"",
		<h1 key="title" className="text-pink font-bold text-xl">
			# Learning Rust the hard way: reverse engineering a 2000s P2P protocol
		</h1>,
		"",
		<div key="update" className="border-l-2 border-yellow pl-3">
			<span className="text-yellow font-bold">Update, September 2026:</span> soulseek-rs has matured
			a lot since I wrote this. It shares files now, browses other people's collections, resumes
			dead transfers, and does chat rooms and private messages. There is a TUI, a CLI built for
			scripts and agents, a daemon mode, and a Homebrew tap. Check it out at{" "}
			<a href="https://re-invention.nl/soulseek-rs/" className="text-blue underline">
				re-invention.nl/soulseek-rs
			</a>
			.
		</div>,
		"",
		<div key="video" className="flex flex-col gap-1">
			<video
				src="/images/posts/learning-rust-the-hard-way/soulseek-rs-demo.webm"
				poster="/images/posts/learning-rust-the-hard-way/soulseek-rs-demo-poster.webp"
				preload="none"
				width={2792}
				height={1958}
				controls
				className="max-w-full rounded border border-border bg-black"
			/>
			<span className="text-comment text-sm">{"// soulseek-rs demo"}</span>
		</div>,
		"",
		<span key="hook1">
			On a flight to Costa Rica, 12 hours offline with my laptop and a folder of Wireshark captures.
		</span>,
		"",
		<span key="hook2">
			After months of staring at hex dumps, something clicked. I finally got file transfers working.
		</span>,
		"",
		<span key="hook3" className="text-orange font-bold">
			It was an off-by-one bit error.
		</span>,
		"",
		<h2 key="challenge" className="text-green font-bold text-lg">
			## What was I even doing?
		</h2>,
		"",
		<span key="intro1">
			I wanted to really learn Rust. I needed a challenge after so many years of building systems
			for the web. <span className="text-green font-bold">I wanted real systems programming</span>,
			not another tutorial.
		</span>,
		"",
		<span key="intro2">
			So I picked something close to my heart: <span className="text-blue font-bold">Soulseek</span>
			, the underground music sharing network that's been running since the early 2000s, and I've
			been using it to pirate music for my DJ sets.
		</span>,
		"",
		<Lightbox
			key="img1"
			src="/images/posts/learning-rust-the-hard-way/soulseek_client.webp"
			alt="Old Soulseek Windows client"
			width={800}
			height={600}
		/>,
		"",
		<h2 key="rules" className="text-green font-bold text-lg">
			## The rules I set myself:
		</h2>,
		<span key="rule1">• No external dependencies (just Rust's standard library)</span>,
		<span key="rule2">
			• Reverse engineer the binary protocol (no peeking at existing implementations)
		</span>,
		<span key="rule3">• No AI assistance - just me, the compiler, and documentation</span>,
		<span key="rule4">• Keep going till it works</span>,
		"",
		<h2 key="struggle" className="text-green font-bold text-lg">
			## The struggle
		</h2>,
		"",
		<span key="p1">
			I got stuck on the protocol for months, testing against the real server instead of a stable
			simulation, because I didn't want to cheat by peeking at existing implementations.
		</span>,
		"",
		<span key="p2">
			Many sleepless nights staring at hex dumps, trying to figure out why my downloads wouldn't
			start transferring.
		</span>,
		"",
		<Lightbox
			key="img2"
			src="/images/posts/learning-rust-the-hard-way/packet_dump.webp"
			alt="tcpdump and hexyl packet analysis"
			width={2608}
			height={1782}
		/>,
		"",
		<span key="p2b">
			That flight with zero distractions finally broke through what months of fragmented debugging
			couldn't.
		</span>,
		"",
		<Lightbox
			key="img3"
			src="/images/posts/learning-rust-the-hard-way/rust_code.webp"
			alt="Rust code for message decoding"
			width={3456}
			height={2168}
		/>,
		"",
		<h2 key="built" className="text-green font-bold text-lg">
			## What I ended up building from scratch
		</h2>,
		"",
		<span key="p3">
			My goal was learning Rust the hard way. In my marathon training, I learned you just have to
			keep running kilometres for your body to adapt to the load. Programming is the same, just
			start building and actually doing things. Even better if you reinvent the wheel a few times.
			So instead of using libraries or reference implementations, I went and implemented things
			you'd normally take off the shelf:
		</span>,
		"",
		<span key="b1">• Binary protocol parsing (managing bits and bytes)</span>,
		<span key="b2">• Async-free networking</span>,
		<span key="b3">• Zlib decompression (following the official RFC)</span>,
		<span key="b4">• Custom logger/log levels & buffering</span>,
		<span key="b5">
			• Speed-ran through trying and building different concurrency models: naive threads per peer,
			to thread pools, to a homegrown actor system and making steps to migrate to a reactor event
			loop (epoll/kqueue)
		</span>,
		"",
		<h2 key="verdict" className="text-green font-bold text-lg">
			## The verdict on Rust
		</h2>,
		"",
		<span key="p4">
			The compiler is brutal until you stop fighting it. Once it compiles, it usually works. But
			productivity-wise? I wouldn't build an information system in it; the kind that captures domain
			and business logic. Those systems are prone to change and require flexibility. In Rust, once
			you define an abstraction or structure, it takes work to change it. You become careful upfront
			because the cost of redesign is high. During this project, I changed my design and
			abstractions many times. Each time was painful.
		</span>,
		"",
		<span key="p5">
			I'm nowhere near done. My code is riddled with .clone() calls. The multi-threading is naive.
			The design doesn't gracefully handle tens of thousands of peer connections yet, and you can't
			even share files, making it a very incomplete client.
		</span>,
		"",
		<span key="p6">But searching and downloading works, and that's a milestone!</span>,
		"",
		<div key="update-sharing" className="border-l-2 border-yellow pl-3">
			<span className="text-yellow font-bold">Update, December 2026:</span> you can share files now,
			and soulseek-rs covers the full modern Soulseek protocol. See the note at the top for the
			rest.
		</div>,
		"",
		<Lightbox
			key="img-costa"
			src="/images/posts/learning-rust-the-hard-way/costa_rica.webp"
			alt="Hacking in the Costa Rica jungle"
			width={1280}
			height={960}
		/>,
		"",
		<span key="link">
			Find the project on:{" "}
			<a href="https://re-invention.nl/soulseek-rs/" className="text-blue underline">
				https://re-invention.nl/soulseek-rs/
			</a>{" "}
			or{" "}
			<a href="https://github.com/michel/soulseek-rs" className="text-blue underline">
				GitHub
			</a>
		</span>,
		"",
		<span key="tags" className="text-comment">
			#rust #systemsprogramming #learning #soulseek #rustlang #softwareengineering
		</span>,
	],
}
