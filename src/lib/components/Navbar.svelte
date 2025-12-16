<script lang="ts">
	import { navLinks } from '$lib/data';
	
	let mobileMenuOpen = $state(false);
	let scrolled = $state(false);
	
	$effect(() => {
		const handleScroll = () => {
			scrolled = window.scrollY > 20;
		};
		
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	});
	
	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}
	
	function closeMobileMenu() {
		mobileMenuOpen = false;
	}
</script>

<header
	class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 {scrolled ? 'bg-[#0d0d0d]/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.3)] border-b border-[#2d2d2d]/50' : ''}"
>
	<nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex items-center justify-between h-16 lg:h-20">
			<!-- Logo -->
			<a href="/" class="flex items-center space-x-3 group">
				<div class="relative">
					<div class="w-11 h-11 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-[#7a9b3d]/20 group-hover:shadow-[#7a9b3d]/40">
						<span class="text-white font-bold text-xl">F</span>
					</div>
					<div class="absolute inset-0 bg-gradient-to-br from-[#7a9b3d] to-[#6a8734] rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
				</div>
				<span class="text-2xl font-bold text-white group-hover:text-[#7a9b3d] transition-colors duration-300">Flivo</span>
			</a>
			
			<!-- Desktop Navigation -->
			<div class="hidden lg:flex items-center space-x-1">
				{#each navLinks as link}
					<a
						href={link.href}
						class="text-[#b0b0b0] hover:text-white px-4 py-2 rounded-lg hover:bg-white/5 transition-all duration-300 font-medium relative group"
					>
						{link.label}
						<span class="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#7a9b3d] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
					</a>
				{/each}
			</div>
			
			<!-- Desktop Actions -->
			<div class="hidden lg:flex items-center space-x-2">
				<!-- Search Button -->
				<button
					class="p-3 text-[#8a8a8a] hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300"
					aria-label="Search"
				>
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
					</svg>
				</button>
				
				<!-- Cart Button -->
				<a
					href="/cart"
					class="relative p-3 text-[#8a8a8a] hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 group"
					aria-label="Shopping cart"
				>
					<svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
					</svg>
					<span class="absolute top-1 right-1 w-5 h-5 bg-gradient-to-r from-[#c84d2a] to-[#a03d20] text-white text-[10px] rounded-full flex items-center justify-center font-bold shadow-lg shadow-[#c84d2a]/30">
						0
					</span>
				</a>
				
				<!-- CTA Button -->
				<a
					href="/shop"
					class="relative ml-2 bg-gradient-to-r from-[#7a9b3d] to-[#6a8734] hover:from-[#8fb04a] hover:to-[#7a9b3d] text-white px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-[#7a9b3d]/20 hover:shadow-[#7a9b3d]/40 group overflow-hidden"
				>
					<span class="relative z-10 flex items-center gap-2">
						Shop Now
						<svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
						</svg>
					</span>
				</a>
			</div>
			
			<!-- Mobile Menu Button -->
			<button
				class="lg:hidden p-2 text-[#e8e8e8] hover:text-[#7a9b3d] transition-colors"
				onclick={toggleMobileMenu}
				aria-label="Toggle menu"
				aria-expanded={mobileMenuOpen}
			>
				{#if mobileMenuOpen}
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
					</svg>
				{:else}
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
					</svg>
				{/if}
			</button>
		</div>
		
		<!-- Mobile Menu -->
		{#if mobileMenuOpen}
			<div class="lg:hidden glass rounded-2xl mt-4 p-6 border border-[#2d2d2d]/50 animate-fade-in">
				<div class="flex flex-col space-y-2">
					{#each navLinks as link}
						<a
							href={link.href}
							class="text-[#b0b0b0] hover:text-white hover:bg-white/5 transition-all duration-300 font-medium py-3 px-4 rounded-xl"
							onclick={closeMobileMenu}
						>
							{link.label}
						</a>
					{/each}
					<div class="h-px bg-gradient-to-r from-transparent via-[#3d3d3d] to-transparent my-4"></div>
					<a
						href="/cart"
						class="text-[#b0b0b0] hover:text-white hover:bg-white/5 transition-all duration-300 font-medium py-3 px-4 rounded-xl flex items-center"
						onclick={closeMobileMenu}
					>
						<svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
						</svg>
						Cart (0)
					</a>
					<a
						href="/shop"
						class="bg-gradient-to-r from-[#7a9b3d] to-[#6a8734] text-white px-6 py-4 rounded-xl font-semibold text-center transition-all shadow-lg shadow-[#7a9b3d]/20 flex items-center justify-center gap-2 mt-2"
						onclick={closeMobileMenu}
					>
						Shop Now
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
						</svg>
					</a>
				</div>
			</div>
		{/if}
	</nav>
</header>
