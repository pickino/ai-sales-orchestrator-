/**
 * Guerrilla Outreach Chatbot Widget
 * Injected for screenshots to show the value proposition.
 */
(function() {
    window.initGuerrillaChatbot = function(config) {
        // Create container
        const div = document.createElement('div');
        div.id = 'guerrilla-chatbot-preview';
        div.style.position = 'fixed';
        div.style.top = '50px'; // Positioned higher up to avoid cookie banners
        div.style.right = '50px';
        div.style.width = '320px';
        div.style.height = 'auto';
        div.style.maxHeight = '450px';
        div.style.backgroundColor = 'white';
        div.style.border = `2px solid ${config.primaryColor || '#000'}`;
        div.style.borderRadius = '12px';
        div.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
        div.style.zIndex = '2147483647'; // Maximum possible z-index
        div.style.padding = '0';
        div.style.display = 'flex';
        div.style.flexDirection = 'column';
        div.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
        div.style.overflow = 'hidden';
        
        const headerColor = config.primaryColor || '#2563eb';
        
        div.innerHTML = `
            <div style="background-color: ${headerColor}; color: white; padding: 12px 16px; font-weight: 600; display: flex; align-items: center; justify-content: space-between;">
                <span>AI Assistant Preview</span>
                <div style="width: 8px; height: 8px; background-color: #4ade80; border-radius: 50%;"></div>
            </div>
            <div style="padding: 16px; flex: 1; overflow-y: auto; font-size: 13px; line-height: 1.5; color: #374151; display: flex; flexDirection: column; gap: 16px;">
                <!-- Message 1 -->
                <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 4px;">
                    <div style="background-color: #e5e7eb; padding: 8px 12px; border-radius: 12px 12px 0 12px; max-width: 85%; font-weight: 500;">
                        ${config.q1 || 'How can we help?'}
                    </div>
                </div>
                
                <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 4px;">
                    <div style="background-color: #f3f4f6; padding: 8px 12px; border-radius: 12px 12px 12px 0; border-left: 3px solid ${headerColor}; max-width: 85%;">
                        ${config.a1 || 'Loading...'}
                    </div>
                </div>
                
                <!-- Message 2 -->
                <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 4px;">
                    <div style="background-color: #e5e7eb; padding: 8px 12px; border-radius: 12px 12px 0 12px; max-width: 85%; font-weight: 500;">
                        ${config.q2 || 'Our services?'}
                    </div>
                </div>

                <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 4px;">
                    <div style="background-color: #f3f4f6; padding: 8px 12px; border-radius: 12px 12px 12px 0; border-left: 3px solid ${headerColor}; max-width: 85%;">
                        ${config.a2 || 'Loading...'}
                    </div>
                </div>
                
                <div style="border-top: 1px solid #e5e7eb; padding-top: 12px; margin-top: 4px;">
                    <div style="font-weight: 600; color: ${headerColor}; margin-bottom: 8px;">${config.lead_gen || 'Book a consultation today:'}</div>
                    <div style="display: flex; gap: 8px;">
                        <input type="text" placeholder="Phone number" style="flex: 1; padding: 8px; border: 1px solid #d1d5db; border-radius: 6px; outline: none; font-size: 12px;">
                        <button style="background-color: ${headerColor}; color: white; border: none; padding: 8px 12px; border-radius: 6px; font-weight: 600; cursor: pointer; font-size: 12px;">Send</button>
                    </div>
                </div>
            </div>
            <div style="background-color: #f9fafb; padding: 6px 16px; font-size: 10px; text-align: center; color: #9ca3af; border-top: 1px solid #f3f4f6;">
                Powered by Guerrilla Outreach
            </div>
        `;
        
        document.body.appendChild(div);
        console.log('Chatbot injected successfully at top-right.');
    };
})();
