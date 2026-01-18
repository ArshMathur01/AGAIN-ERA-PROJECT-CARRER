document.addEventListener('DOMContentLoaded', () => {
    // 1. Create Styles
    const style = document.createElement('style');
    style.innerHTML = `
        .cb-widget-btn {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #00f3ff, #bc13fe);
            border-radius: 50%;
            box-shadow: 0 0 20px rgba(0, 243, 255, 0.4);
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            z-index: 9999;
            transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            border: 2px solid rgba(255, 255, 255, 0.2);
        }

        .cb-widget-btn:hover {
            transform: scale(1.1) rotate(5deg);
            box-shadow: 0 0 30px rgba(188, 19, 254, 0.6);
        }

        .cb-widget-icon {
            font-size: 28px;
            color: #fff;
        }

        .cb-widget-modal {
            position: fixed;
            bottom: 100px;
            right: 30px;
            width: 380px;
            height: 600px;
            background: #050507;
            border-radius: 20px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
            z-index: 9998;
            display: none;
            flex-direction: column;
            overflow: hidden;
            animation: slideIn 0.3s ease forwards;
        }

        @keyframes slideIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .cb-iframe {
            width: 100%;
            height: 100%;
            border: none;
        }

        .cb-close-btn {
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(0, 0, 0, 0.5);
            color: #fff;
            border: none;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            cursor: pointer;
            z-index: 10000;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 16px;
        }

        @media (max-width: 480px) {
            .cb-widget-modal {
                width: 90%;
                right: 5%;
                bottom: 100px;
                height: 70vh;
            }
        }
    `;
    document.head.appendChild(style);

    // 2. Create Button
    const btn = document.createElement('div');
    btn.className = 'cb-widget-btn';
    btn.innerHTML = '<i class="fa-solid fa-robot cb-widget-icon"></i>';
    document.body.appendChild(btn);

    // 3. Create Modal (Lazy Load)
    let modal = null;

    btn.addEventListener('click', () => {
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'cb-widget-modal';
            modal.innerHTML = `
                <button class="cb-close-btn"><i class="fa-solid fa-xmark"></i></button>
                <iframe src="career-bot.html" class="cb-iframe" title="Again Era Bot"></iframe>
            `;
            document.body.appendChild(modal);

            // Close Logic
            modal.querySelector('.cb-close-btn').addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }

        // Toggle Display
        if (modal.style.display === 'none' || modal.style.display === '') {
            modal.style.display = 'flex';
        } else {
            modal.style.display = 'none';
        }
    });

    // Expose global function to open bot
    window.openAgainEraBot = () => {
        if (modal && modal.style.display === 'flex') return;
        btn.click();
    };
});
