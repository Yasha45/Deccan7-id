<?php get_header(); ?>
<section class="d7-pagehead"><div class="d7-wrap"><h1><?php the_title(); ?></h1></div></section>
<section class="d7-section"><div class="d7-wrap d7-content">
<?php while ( have_posts() ) : the_post(); the_content(); endwhile; ?>
</div></section>
<?php get_footer(); ?>
