<script lang="ts">
	import { faqs } from '$lib/data';
	
	let openIndex = $state<number | null>(null);
	
	function toggleFaq(index: number) {
		openIndex = openIndex === index ? null : index;
	}
</script>

<section class="relative py-24 lg:py-36 bg-[#0d0d0d] overflow-hidden">
	<!-- Background Effects -->
	<div class="absolute inset-0">
		<div class="absolute top-0 left-0 w-[600px] h-[600px] bg-[#d4af37]/5 rounded-full blur-[200px]"></div>
	</div>
	
	<div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Section Header -->
		<div class="text-center mb-16">
			<div class="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6">
				<span class="w-1.5 h-1.5 bg-[#d4af37] rounded-full animate-pulse"></span>
				<span class="text-[#d4af37] text-sm font-semibold uppercase tracking-wider">FAQ</span>
			</div>
			<h2 class="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
				Frequently Asked <span class="bg-gradient-to-r from-[#7a9b3d] to-[#d4af37] bg-clip-text text-transparent">Questions</span>
			</h2>
			<p class="text-[#8a8a8a] text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
				Got questions? We've got answers. If you don't find what you're looking for, feel free to contact us.
			</p>
		</div>
		
		<!-- FAQ Accordion -->
		<div class="space-y-4">
			{#each faqs as faq, i}
				<div class="glass rounded-2xl border border-[#2d2d2d] overflow-hidden transition-all duration-300 {openIndex === i ? 'border-[#7a9b3d]/50 shadow-lg shadow-[#7a9b3d]/10' : 'hover:border-[#3d3d3d]'}">
					<button
						onclick={() => toggleFaq(i)}
						class="w-full flex items-center justify-between p-6 text-left transition-colors group"
						aria-expanded={openIndex === i}
					>
						<span class="text-white font-semibold pr-8 group-hover:text-[#7a9b3d] transition-colors {openIndex === i ? 'text-[#7a9b3d]' : ''}">{faq.question}</span>
						<span class="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-300 {openIndex === i ? 'bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] shadow-lg shadow-[#7a9b3d]/30 rotate-180' : 'bg-[#1a1a1a] group-hover:bg-[#252525]'}">
							<svg
								class="w-5 h-5 text-white transition-transform"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
							</svg>
						</span>
					</button>
					
					{#if openIndex === i}
						<div class="px-6 pb-6 animate-fade-in">
							<div class="h-px bg-gradient-to-r from-transparent via-[#2d2d2d] to-transparent mb-5"></div>
							<p class="text-[#8a8a8a] leading-relaxed">{faq.answer}</p>
						</div>
					{/if}
				</div>
			{/each}
		</div>
		
		<!-- Contact CTA -->
		<div class="text-center mt-14">
			<div class="glass inline-flex flex-col items-center gap-4 rounded-2xl px-10 py-8 border border-[#2d2d2d]">
				<p class="text-[#8a8a8a]">Still have questions?</p>
				<a
					href="/contact"
					class="inline-flex items-center gap-3 text-[#7a9b3d] hover:text-[#8fb04a] font-semibold transition-colors group"
				>
					Contact Our Support Team
					<svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
					</svg>
				</a>
			</div>
		</div>
	</div>
</section>
