<script lang="ts">
	import { faqs } from '$lib/data';
	
	let activeIndex = $state<number | null>(null);
	
	function toggle(index: number) {
		activeIndex = activeIndex === index ? null : index;
	}
	
	const categories = ['All', 'Ordering', 'Shipping', 'Products', 'Returns'];
	let selectedCategory = $state('All');
	
	let filteredFaqs = $derived(
		selectedCategory === 'All' 
			? faqs 
			: faqs.filter(faq => faq.category === selectedCategory.toLowerCase())
	);
</script>

<svelte:head>
	<title>FAQs - Flivo</title>
	<meta name="description" content="Frequently asked questions about Flivo's high-protein condiments." />
</svelte:head>

<section class="pt-32 pb-20 bg-[#1a1a1a] min-h-screen">
	<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<span class="inline-block px-4 py-2 bg-[#7a9b3d]/20 text-[#7a9b3d] rounded-full text-sm font-medium mb-6">
				Help Center
			</span>
			<h1 class="text-3xl lg:text-5xl font-bold text-white mb-4">
				Frequently Asked Questions
			</h1>
			<p class="text-[#a0a0a0] text-lg">
				Got questions? We've got answers.
			</p>
		</div>
		
		<!-- Category Filter -->
		<div class="flex flex-wrap justify-center gap-2 mb-8">
			{#each categories as category}
				<button
					onclick={() => selectedCategory = category}
					class="px-4 py-2 rounded-full text-sm font-medium transition-colors {selectedCategory === category 
						? 'bg-[#7a9b3d] text-white' 
						: 'bg-[#2d2d2d] text-[#a0a0a0] hover:bg-[#3d3d3d]'}"
				>
					{category}
				</button>
			{/each}
		</div>
		
		<!-- FAQ List -->
		<div class="space-y-4">
			{#each filteredFaqs as faq, index}
				<div class="bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-xl border border-[#3d3d3d] overflow-hidden">
					<button
						onclick={() => toggle(index)}
						class="w-full flex items-center justify-between p-6 text-left"
					>
						<span class="text-white font-medium pr-4">{faq.question}</span>
						<svg 
							class="w-5 h-5 text-[#7a9b3d] transition-transform flex-shrink-0 {activeIndex === index ? 'rotate-180' : ''}" 
							fill="none" 
							stroke="currentColor" 
							viewBox="0 0 24 24"
						>
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
						</svg>
					</button>
					{#if activeIndex === index}
						<div class="px-6 pb-6">
							<p class="text-[#a0a0a0]">{faq.answer}</p>
						</div>
					{/if}
				</div>
			{/each}
		</div>
		
		<!-- Still Have Questions -->
		<div class="mt-16 text-center bg-gradient-to-br from-[#252525] to-[#2d2d2d] rounded-2xl p-8 border border-[#3d3d3d]">
			<h2 class="text-2xl font-bold text-white mb-4">Still have questions?</h2>
			<p class="text-[#a0a0a0] mb-6">
				Can't find what you're looking for? Our support team is here to help.
			</p>
			<a
				href="/contact"
				class="inline-flex items-center gap-2 bg-[#7a9b3d] hover:bg-[#6a8b2d] text-white font-bold py-3 px-6 rounded-full transition-colors"
			>
				Contact Support
				<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
				</svg>
			</a>
		</div>
	</div>
</section>
