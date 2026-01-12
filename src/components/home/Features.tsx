function Features() {
    return (
        <section className='features'>
            <h2 className='features-title'>Designed for the future</h2>

            <div className='features-container'>
                <div className='features-content'>
                    <div className='feature-item'>
                        <h3 className='feature-item-title'>
                            Introducing an extensible editor
                        </h3>
                        <p className='feature-item-text'>
                            Blogr features an exceedingly intuitive interface
                            which lets you focus on one thing: creating content.
                            The editor supports management of multiple blogs and
                            allows easy manipulation of embeds such as images,
                            videos, and Markdown. Extensibility with plugins and
                            themes provide easy ways to add functionality or
                            change the looks of a blog.
                        </p>
                    </div>

                    <div className='feature-item'>
                        <h3 className='feature-item-title'>
                            Robust content management
                        </h3>
                        <p className='feature-item-text'>
                            Flexible content management enables users to easily
                            move through posts. Increase the usability of your
                            blog by adding customized categories, sections,
                            format, or flow. With this functionality, you're in
                            full control.
                        </p>
                    </div>
                </div>

                <div className='features-image-wrapper'>
                    <img
                        src='/illustration-editor-desktop.svg'
                        alt='Editor illustration'
                        className='features-illustration'
                    />
                </div>
            </div>
        </section>
    );
}

export default Features;
