<?php get_header(); ?>
<section class="d7-section"><div class="d7-wrap d7-content">
<?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
	<article <?php post_class( 'd7-post' ); ?>>
		<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
		<?php the_excerpt(); ?>
	</article>
<?php endwhile; the_posts_pagination(); else : ?>
	<p><?php esc_html_e( 'Nothing found.', 'deccan7' ); ?></p>
<?php endif; ?>
</div></section>
<?php get_footer(); ?>
