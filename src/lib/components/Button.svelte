<script lang="ts">
	interface Props {
		variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
		size?: 'sm' | 'md' | 'lg';
		href?: string;
		disabled?: boolean;
		fullWidth?: boolean;
		class?: string;
		onclick?: () => void;
		children: import('svelte').Snippet;
	}
	
	let {
		variant = 'primary',
		size = 'md',
		href,
		disabled = false,
		fullWidth = false,
		class: className = '',
		onclick,
		children
	}: Props = $props();
	
	const baseStyles = 'group inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d0d] relative overflow-hidden';
	
	const variantStyles = {
		primary: 'bg-gradient-to-r from-[#7a9b3d] to-[#6a8734] hover:from-[#8fb04a] hover:to-[#7a9b3d] text-white focus-visible:ring-[#7a9b3d] shadow-lg shadow-[#7a9b3d]/20 hover:shadow-[#7a9b3d]/40 hover:scale-105',
		secondary: 'bg-gradient-to-r from-[#c84d2a] to-[#a03d20] hover:from-[#d96040] hover:to-[#c84d2a] text-white focus-visible:ring-[#c84d2a] shadow-lg shadow-[#c84d2a]/20 hover:shadow-[#c84d2a]/40 hover:scale-105',
		outline: 'border-2 border-[#7a9b3d] text-[#7a9b3d] hover:bg-[#7a9b3d]/10 hover:border-[#8fb04a] focus-visible:ring-[#7a9b3d] hover:scale-105',
		ghost: 'text-[#b0b0b0] hover:text-[#7a9b3d] hover:bg-white/5 focus-visible:ring-[#7a9b3d]'
	};
	
	const sizeStyles = {
		sm: 'px-5 py-2.5 text-sm',
		md: 'px-7 py-3 text-base',
		lg: 'px-9 py-4 text-lg'
	};
	
	const disabledStyles = 'opacity-50 cursor-not-allowed hover:scale-100 hover:shadow-none from-[#4a4a4a] to-[#3a3a3a]';
</script>

{#if href && !disabled}
	<a
		{href}
		class="{baseStyles} {variantStyles[variant]} {sizeStyles[size]} {fullWidth ? 'w-full' : ''} {className}"
	>
		<span class="relative z-10 flex items-center gap-2">
			{@render children()}
		</span>
	</a>
{:else}
	<button
		{disabled}
		{onclick}
		class="{baseStyles} {variantStyles[variant]} {sizeStyles[size]} {disabled ? disabledStyles : ''} {fullWidth ? 'w-full' : ''} {className}"
	>
		<span class="relative z-10 flex items-center gap-2">
			{@render children()}
		</span>
	</button>
{/if}
