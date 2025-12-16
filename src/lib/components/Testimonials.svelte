<script lang="ts">
	import { testimonials } from '$lib/data';
	
	let currentIndex = $state(0);
	
	function nextTestimonial() {
		currentIndex = (currentIndex + 1) % testimonials.length;
	}
	
	function prevTestimonial() {
		currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
	}
	
	function goToTestimonial(index: number) {
		currentIndex = index;
	}
</script>

<section class="relative py-24 lg:py-36 bg-[#0d0d0d] overflow-hidden">
	<!-- Background Effects -->
	<div class="absolute inset-0">
		<div class="absolute top-0 right-1/4 w-[800px] h-[800px] bg-[#7a9b3d]/5 rounded-full blur-[200px]"></div>
		<div class="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[#d4af37]/5 rounded-full blur-[150px]"></div>
	</div>
	
	<div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<!-- Section Header -->
		<div class="text-center mb-20">
			<div class="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6">
				<span class="w-1.5 h-1.5 bg-[#d4af37] rounded-full animate-pulse"></span>
				<span class="text-[#d4af37] text-sm font-semibold uppercase tracking-wider">Testimonials</span>
			</div>
			<h2 class="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
				Loved by <span class="bg-gradient-to-r from-[#7a9b3d] via-[#8fb04a] to-[#d4af37] bg-clip-text text-transparent">Fitness Enthusiasts</span>
			</h2>
			<p class="text-[#8a8a8a] text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
				Join thousands of health-conscious customers who've made the switch to Flivo.
			</p>
		</div>
		
		<!-- Testimonials Carousel -->
		<div class="relative max-w-4xl mx-auto">
			<!-- Main Testimonial Card -->
			<div class="relative glass rounded-3xl p-8 lg:p-14 border border-[#2d2d2d]">
				<!-- Decorative elements -->
				<div class="absolute -top-px left-20 right-20 h-px bg-gradient-to-r from-transparent via-[#7a9b3d]/50 to-transparent"></div>
				<div class="absolute -bottom-px left-20 right-20 h-px bg-gradient-to-r from-transparent via-[#7a9b3d]/50 to-transparent"></div>
				
				<!-- Quote Icon -->
				<div class="absolute -top-7 left-10">
					<div class="w-14 h-14 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-2xl flex items-center justify-center shadow-xl shadow-[#7a9b3d]/30 rotate-3">
						<svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
							<path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
						</svg>
					</div>
				</div>
				
				<!-- Content -->
				<div class="pt-6">
					<!-- Stars -->
					<div class="flex gap-1.5 mb-8">
						{#each { length: 5 } as _, i}
							<svg
								class="w-6 h-6 {i < testimonials[currentIndex].rating ? 'text-[#d4af37]' : 'text-[#2d2d2d]'} transition-colors"
								fill="currentColor"
								viewBox="0 0 20 20"
							>
								<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
							</svg>
						{/each}
					</div>
					
					<!-- Quote -->
					<blockquote class="text-white text-xl lg:text-3xl font-medium mb-10 leading-relaxed">
						"{testimonials[currentIndex].content}"
					</blockquote>
					
					<!-- Author -->
					<div class="flex items-center gap-5">
						<div class="relative">
							<div class="w-16 h-16 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-[#7a9b3d]/20">
								{testimonials[currentIndex].name.charAt(0)}
							</div>
							<div class="absolute -bottom-1 -right-1 w-5 h-5 bg-[#d4af37] rounded-lg flex items-center justify-center">
								<svg class="w-3 h-3 text-[#1a1a1a]" fill="currentColor" viewBox="0 0 20 20">
									<path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
								</svg>
							</div>
						</div>
						<div>
							<div class="text-white font-bold text-lg">{testimonials[currentIndex].name}</div>
							<div class="text-[#8a8a8a] text-sm">{testimonials[currentIndex].role}</div>
						</div>
						{#if testimonials[currentIndex].productUsed}
							<div class="ml-auto hidden sm:block">
								<span class="bg-[#7a9b3d]/10 text-[#7a9b3d] px-4 py-2 rounded-xl text-sm font-medium border border-[#7a9b3d]/20">
									Uses: {testimonials[currentIndex].productUsed}
								</span>
							</div>
						{/if}
					</div>
				</div>
			</div>
			
			<!-- Navigation Arrows -->
			<button
				onclick={prevTestimonial}
				class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-14 w-12 h-12 glass hover:bg-[#7a9b3d] rounded-xl flex items-center justify-center text-white transition-all duration-300 border border-[#2d2d2d] hover:border-[#7a9b3d] hover:scale-110 hover:shadow-lg hover:shadow-[#7a9b3d]/20 group"
				aria-label="Previous testimonial"
			>
				<svg class="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
				</svg>
			</button>
			
			<button
				onclick={nextTestimonial}
				class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-14 w-12 h-12 glass hover:bg-[#7a9b3d] rounded-xl flex items-center justify-center text-white transition-all duration-300 border border-[#2d2d2d] hover:border-[#7a9b3d] hover:scale-110 hover:shadow-lg hover:shadow-[#7a9b3d]/20 group"
				aria-label="Next testimonial"
			>
				<svg class="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
				</svg>
			</button>
			
			<!-- Dots -->
			<div class="flex justify-center gap-3 mt-10">
				{#each testimonials as _, i}
					<button
						onclick={() => goToTestimonial(i)}
						class="h-2 rounded-full transition-all duration-300 {i === currentIndex ? 'w-10 bg-gradient-to-r from-[#7a9b3d] to-[#8fb04a]' : 'w-2 bg-[#3d3d3d] hover:bg-[#5a5a5a]'}"
						aria-label="Go to testimonial {i + 1}"
					></button>
				{/each}
			</div>
		</div>
		
		<!-- Trust Badge -->
		<div class="text-center mt-20">
			<div class="inline-flex items-center gap-5 glass rounded-full px-8 py-4 border border-[#2d2d2d]">
				<div class="flex -space-x-3">
					{#each { length: 4 } as _, i}
						<div class="w-10 h-10 rounded-full bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] border-3 border-[#0d0d0d] flex items-center justify-center text-white text-sm font-bold shadow-lg" style="z-index: {4 - i};">
							{['R', 'P', 'A', 'S'][i]}
						</div>
					{/each}
					<div class="w-10 h-10 rounded-full bg-[#1a1a1a] border-3 border-[#0d0d0d] flex items-center justify-center text-[#8a8a8a] text-xs font-bold" style="z-index: 0;">
						+9K
					</div>
				</div>
				<span class="text-white font-medium">Join <span class="text-[#7a9b3d] font-bold">10,000+</span> healthy eaters</span>
			</div>
		</div>
	</div>
</section>
