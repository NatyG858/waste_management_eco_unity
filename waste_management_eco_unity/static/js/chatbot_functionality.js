        const chatbox = document.getElementById('chatbox');
        const chatForm = document.getElementById('chat-form');
        const userInput = document.getElementById('user-input');

        function appendMessage(msg, sender) {
            const msgDiv = document.createElement('div');
            msgDiv.className = sender === 'user' ? 'user-msg' : 'bot-msg';
            msgDiv.textContent = msg;
            chatbox.appendChild(msgDiv);
            chatbox.scrollTop = chatbox.scrollHeight;
        }

        function botResponse(input) {
            const msg = input.toLowerCase();
            if (msg.includes('navigate') || msg.includes('navigation') || msg.includes('go to') || msg.includes('take me to') || msg.includes('show me') || (msg.includes('different') && msg.includes('pages'))) {
                if (msg.includes('learning')) {
                    return 'Sure! <a href="learning_page.html">Click here to go to the Learning Page</a>.';
                }
                if (msg.includes('feedback')) {
                    return 'Of course! <a href="feedback_page.html">Click here to go to the Feedback Page</a>.';
                }
                if (msg.includes('events')) {
                    return 'Absolutely! <a href="events_page.html">Click here to go to the Events Page</a>.';
                }
                if (msg.includes('report')) {
                    return 'Certainly! <a href="report_page.html">Click here to go to the Report Page</a>.';
                }
                if (msg.includes('rewards')) {
                    return 'Definitely! <a href="rewards_page.html">Click here to go to the Rewards Page</a>.';
                }
                 if (msg.includes('home')) {
                    return 'Sure! <a href="home_page.html">Click here to go to the Home Page</a>.';
                }
                 if (msg.includes('logout') || msg.includes('log out')) {
                    return 'You can log out by clicking <a href="login_page.html">here</a>.';
                }
                return 'I can help you navigate to different pages! Available pages: <a href="learning_page.html">Learning</a>, <a href="feedback_page.html">Feedback</a>, <a href="events_page.html">Events</a>, <a href="report_page.html">Report</a>, <a href="rewards_page.html">Rewards</a>, or <a href="home_page.html">Home</a>. Just click any link or tell me which page you want to visit!';
            }
            if (msg.includes('help') || msg.includes('what can you do') || msg.includes('assistance')) {
                return 'I can help you with several things: navigate to different pages, provide information about waste management, recycling tips, environmental facts, and eco-friendly practices. What would you like to know?';
            }
            if (msg.includes('waste management') || msg.includes('waste disposal')) {
                return 'Waste management involves collecting, transporting, processing, and recycling waste materials. Do you want tips on recycling?';
            }
            // Handle specific requests for recycling tips
            if (msg.includes('recycling tips') || (msg.includes('tips') && msg.includes('recycling')) || msg.includes('how to recycle')) {
                return 'Here are essential recycling tips: Clean containers before recycling, Check plastic recycling numbers (1-7), Break down cardboard boxes, Don\'t recycle plastic bags in bins (take to stores), Remove caps from bottles, Remove labels when possible. Small actions make a big impact!';
            }
            // Handle affirmative responses to waste management recycling question
            if ((msg.includes('yes') || msg.includes('sure') || msg.includes('okay') || msg.includes('ok')) && (msg.includes('tips') || msg.includes('recycling') || msg.includes('waste'))) {
                return 'Here are essential recycling tips: Clean containers before recycling, Check plastic recycling numbers (1-7), Break down cardboard boxes, Don\'t recycle plastic bags in bins (take to stores), Remove caps from bottles, Remove labels when possible. Small actions make a big impact!';
            }
            if (msg.includes('environment') || msg.includes('environmental impact') || msg.includes('carbon footprint')) {
                return 'Protecting our environment is crucial! Reducing waste, recycling, using renewable energy, and sustainable practices all help minimize environmental impact. Would you like specific eco-friendly tips?';
            }
            // Handle specific requests for eco-friendly tips
            if (msg.includes('eco-friendly tips') || (msg.includes('tips') && msg.includes('eco')) || msg.includes('green tips') || msg.includes('environmental tips')) {
                return 'Here are great eco-friendly tips: Switch to LED bulbs to save energy, Take shorter showers, Walk, bike, or use public transport, Use reusable bags and water bottles, Start composting organic waste, Unplug electronics when not in use, Choose local and seasonal foods. Every small step counts!';
            }
            // Handle affirmative responses to eco-friendly tips question
            if ((msg.includes('yes') || msg.includes('sure') || msg.includes('okay') || msg.includes('ok')) && (msg.includes('eco') || msg.includes('environmental') || msg.includes('green') || msg.includes('tips'))) {
                return 'Here are great eco-friendly tips: Switch to LED bulbs to save energy, Take shorter showers, Walk, bike, or use public transport, Use reusable bags and water bottles, Start composting organic waste, Unplug electronics when not in use, Choose local and seasonal foods. Every small step counts!';
            }
            if (msg.includes('recycle') || msg.includes('recycling')) {
                return 'Recycling helps reduce waste. You can recycle paper, plastic, glass, and metals. Do you want to know what can be recycled in your area?';
            }
            if (msg.includes('what can be recycled')) {
                return 'Great! Here\'s what you can typically recycle: Paper (newspapers, magazines, office paper), Glass bottles and jars, Plastic bottles (check for recycling numbers 1-7), Metal cans (aluminum and steel), Cardboard boxes. Remember to clean containers before recycling!';
            }
            // Handle affirmative responses to recyclable items question
            if ((msg.includes('yes') || msg.includes('sure') || msg.includes('okay') || msg.includes('ok')) && (msg.includes('know') || msg.includes('area') || msg.includes('what') || msg.includes('can be'))) {
                return 'Great! Here\'s what you can typically recycle: Paper (newspapers, magazines, office paper), Glass bottles and jars, Plastic bottles (check for recycling numbers 1-7), Metal cans (aluminum and steel), Cardboard boxes. Remember to clean containers before recycling!';
            }
            // Handle simple affirmative responses (fallback for general recycling questions)
            if (msg === 'yes' || msg === 'sure' || msg === 'okay' || msg === 'ok' || msg === 'yes please') {
                return 'Great! Here\'s what you can typically recycle: Paper (newspapers, magazines, office paper), Glass bottles and jars, Plastic bottles (check for recycling numbers 1-7), Metal cans (aluminum and steel), Cardboard boxes. Remember to clean containers before recycling!';
            }
            // Handle sustainability questions BEFORE generic "tell me" pattern
            if (msg.includes('sustainability') || msg.includes('sustainable')) {
                if (msg.includes('practices') || msg.includes('practice')) {
                    return 'Here are key sustainability practices: Reduce energy consumption by using LED bulbs and unplugging devices, Choose reusable products over disposables, Practice proper waste sorting and recycling, Use public transport or bike instead of driving, Support local and organic food sources, Conserve water by taking shorter showers, Compost organic waste. Every action contributes to a sustainable future!';
                }
                return 'Sustainability means meeting our needs without compromising future generations. Simple actions like reducing energy consumption, choosing reusable products, and proper waste sorting make a big difference! Would you like to know about specific sustainability practices?';
            }
            // Handle general responses that need more context
            if (msg.includes('tell me') && !msg.includes('yes') && !msg.includes('sure')) {
                return 'I\'d be happy to help! Could you be more specific? You can ask about recycling tips, eco-friendly advice, sustainability practices, or navigation to different pages.';
            }
            if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
                return 'Hello! How can I assist you today? You can ask about navigation, waste management, or recycling.';
            }
            if (msg.includes('good morning') || msg.includes('good afternoon') || msg.includes('good evening')) {
                return 'Good day! I\'m here to help you with eco-friendly practices and navigating our platform. How can I assist you?';
            }
            if (msg.includes('thank') || msg.includes('thanks') || msg.includes('than you')) {
                return 'You\'re welcome! Let me know if you have more questions.';
            }
            if (msg.includes('bye') || msg.includes('goodbye') || msg.includes('see you')) {
                return 'Goodbye! Keep up the great work with your eco-friendly efforts. See you soon!';
            }
            return 'Sorry, I didn\'t understand that. You can ask about navigation, waste management, recycling, sustainability, or environmental tips.';
        }

        chatForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const userMsg = userInput.value.trim();
            if (!userMsg) return;
            appendMessage(userMsg, 'user');
            userInput.value = '';
            setTimeout(() => {
                let response = botResponse(userMsg);
                // Allow HTML in bot response (for links)
                const msgDiv = document.createElement('div');
                msgDiv.className = 'bot-msg';
                msgDiv.innerHTML = response;
                chatbox.appendChild(msgDiv);
                chatbox.scrollTop = chatbox.scrollHeight;
            }, 500);
        });

        // Initial bot message
        appendMessage('Hello! I am your assistant. I can help you navigate the website, provide info about waste management and recycling.', 'bot');        