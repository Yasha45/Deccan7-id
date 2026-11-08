<?php
/**
 * Plugin-free contact form: [deccan7_contact_form]
 * Emails the site admin address (Settings > General). Includes nonce + honeypot.
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }

function deccan7_contact_form_shortcode() {
	$status = isset( $_GET['d7_sent'] ) ? sanitize_key( wp_unslash( $_GET['d7_sent'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	ob_start();
	if ( 'ok' === $status ) {
		echo '<p class="d7-form__notice d7-form__notice--ok">' . esc_html__( 'Thank you! Your message has been sent. We will get back to you soon.', 'deccan7' ) . '</p>';
	} elseif ( 'error' === $status ) {
		echo '<p class="d7-form__notice d7-form__notice--err">' . esc_html__( 'Sorry, something went wrong. Please check your details and try again.', 'deccan7' ) . '</p>';
	}
	?>
	<form class="d7-form" method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<input type="hidden" name="action" value="deccan7_contact">
		<?php wp_nonce_field( 'deccan7_contact', 'd7_nonce' ); ?>
		<p class="d7-form__hp" aria-hidden="true"><label>Leave empty <input type="text" name="d7_website" tabindex="-1" autocomplete="off"></label></p>
		<p><label for="d7-name"><?php esc_html_e( 'Name', 'deccan7' ); ?> <span>(<?php esc_html_e( 'required', 'deccan7' ); ?>)</span></label><input id="d7-name" type="text" name="d7_name" required maxlength="100"></p>
		<p><label for="d7-email"><?php esc_html_e( 'Email', 'deccan7' ); ?> <span>(<?php esc_html_e( 'required', 'deccan7' ); ?>)</span></label><input id="d7-email" type="email" name="d7_email" required maxlength="120"></p>
		<p><label for="d7-phone"><?php esc_html_e( 'Phone', 'deccan7' ); ?></label><input id="d7-phone" type="tel" name="d7_phone" maxlength="30"></p>
		<p><label for="d7-message"><?php esc_html_e( 'Message', 'deccan7' ); ?></label><textarea id="d7-message" name="d7_message" rows="6" maxlength="3000"></textarea></p>
		<p><button type="submit" class="d7-btn d7-btn--yellow"><?php esc_html_e( 'Send Message', 'deccan7' ); ?></button></p>
	</form>
	<?php
	return ob_get_clean();
}
add_shortcode( 'deccan7_contact_form', 'deccan7_contact_form_shortcode' );

function deccan7_handle_contact() {
	$back = wp_get_referer() ? remove_query_arg( 'd7_sent', wp_get_referer() ) : home_url( '/' );

	$nonce = isset( $_POST['d7_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['d7_nonce'] ) ) : '';
	if ( ! wp_verify_nonce( $nonce, 'deccan7_contact' ) ) {
		wp_safe_redirect( add_query_arg( 'd7_sent', 'error', $back ) );
		exit;
	}
	// Honeypot: bots fill this in. Pretend success.
	if ( ! empty( $_POST['d7_website'] ) ) {
		wp_safe_redirect( add_query_arg( 'd7_sent', 'ok', $back ) );
		exit;
	}

	$name    = isset( $_POST['d7_name'] ) ? sanitize_text_field( wp_unslash( $_POST['d7_name'] ) ) : '';
	$email   = isset( $_POST['d7_email'] ) ? sanitize_email( wp_unslash( $_POST['d7_email'] ) ) : '';
	$phone   = isset( $_POST['d7_phone'] ) ? sanitize_text_field( wp_unslash( $_POST['d7_phone'] ) ) : '';
	$message = isset( $_POST['d7_message'] ) ? sanitize_textarea_field( wp_unslash( $_POST['d7_message'] ) ) : '';

	if ( '' === $name || ! is_email( $email ) ) {
		wp_safe_redirect( add_query_arg( 'd7_sent', 'error', $back ) );
		exit;
	}

	$subject = sprintf( '[%s] New enquiry from %s', wp_specialchars_decode( get_bloginfo( 'name' ), ENT_QUOTES ), $name );
	$body    = "Name: $name\nEmail: $email\nPhone: $phone\n\nMessage:\n$message\n";
	$headers = array( 'Reply-To: ' . $name . ' <' . $email . '>' );
	$sent    = wp_mail( get_option( 'admin_email' ), $subject, $body, $headers );

	wp_safe_redirect( add_query_arg( 'd7_sent', $sent ? 'ok' : 'error', $back ) );
	exit;
}
add_action( 'admin_post_nopriv_deccan7_contact', 'deccan7_handle_contact' );
add_action( 'admin_post_deccan7_contact', 'deccan7_handle_contact' );
