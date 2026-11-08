<?php get_header(); ?>
<section class="d7-pagehead"><div class="d7-wrap"><h1>404</h1></div></section>
<section class="d7-section"><div class="d7-wrap d7-content"><p><?php esc_html_e( 'Page not found.', 'deccan7' ); ?></p><a class="d7-btn d7-btn--gold" href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Back to home', 'deccan7' ); ?></a></div></section>
<?php get_footer(); ?>
