import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Translations
const resources = {
  en: {
    translation: {
      // Common
      app_name: "Mindful Journey",
      loading: "Loading...",
      save: "Save",
      cancel: "Cancel",
      delete: "Delete",
      edit: "Edit",
      confirm: "Confirm",
      error: "Something went wrong",
      error_temporary: "System update in progress. Please try again.",
      error_connection: "Connection error. Check your internet and try again.",
      error_network: "No internet connection. Try again in a few moments.",
      error_generic:
        "Oops! Something went wrong. Please try sending your message again.",
      success: "Success!",
      add: "Add",
      or: "or",
      sending: "Sending...",

      // Auth
      login: "Login",
      logout: "Logout",
      email: "Email",
      password: "Password",
      email_placeholder: "your@email.com",
      password_placeholder: "••••••••",
      forgot_password: "Forgot your password?",
      reset_password: "Reset Password",
      reset_password_description:
        "We'll send you a link to reset your password",
      reset_email_sent: "Check your email",
      reset_email_sent_description:
        "We sent a password reset link to your email",
      send_reset_link: "Send reset link",
      back_to_login: "Back to login",
      reset_footer: "Remember your password?",
      login_error: "Invalid email or password",
      login_subtitle: "Your safe space for healing and growth",
      login_footer: "Your journey to wellness begins with a single step",
      sign_in: "Begin Your Journey",
      signing_in: "Signing in...",
      safe_confidential: "Safe & Confidential",
      personalized_support: "Personalized Support",
      available_24_7: "24/7 Available",
      signup_subtitle: "Begin your journey to wellness",
      name: "Full name",
      name_placeholder: "Your full name",
      phone: "Phone",
      confirm_password: "Confirm password",
      confirm_password_placeholder: "••••••••",
      creating_account: "Creating account...",
      create_account: "Start my journey",
      already_have_account: "Already have an account? Sign in here",
      signup_footer: "By creating your account, you agree to our terms of use",
      dont_have_account: "Don't have an account? Sign up here",

      // Navigation
      chat: "Chat",
      tasks: "Tasks",
      schedule: "Schedule",
      settings: "Settings",

      // Chat
      chat_placeholder: "Share what's on your mind...",
      chat_welcome:
        "Welcome! I'm here to provide a safe space for your healing journey. I'm trained to help you process difficult experiences and emotions. How are you feeling today?",
      chat_empty: "Your Safe Space",
      chat_empty_subtitle:
        "I'm here to support you on your healing journey. Share what's on your mind whenever you're ready.",
      chat_welcome_intro: "I'm here to support you on your healing and wellness journey. This is a safe space where you can:",
      share: "Share",
      share_desc: "your thoughts and feelings",
      explore: "Explore",
      explore_desc: "your emotions without judgment",
      work: "Work through",
      work_desc: "issues that are in your heart",
      discover: "Discover",
      discover_desc: "new perspectives on your life",
      chat_welcome_anamnesis: "Before we begin our conversations, I need some important information about you so I can help you in the best way possible.",
      lets_start: "Let's get started",

      // Tasks
      tasks_title: "Your Healing Tasks",
      tasks_subtitle: "Small steps towards your wellbeing",
      progress_today: "Progress Today",
      keep_going: "Keep going!",
      completed: "Completed",
      tasks_empty: "No tasks yet",
      task_complete: "Complete",
      task_incomplete: "Incomplete",
      new_task: "New task",
      add_task_placeholder: "What would you like to work on?",
      active_tasks: "Active Tasks",
      completed_tasks: "Completed",
      no_active_tasks:
        "No active tasks. Your therapist will suggest tasks for you.",
      suggested_by_ai: "Suggested for your wellbeing",

      // Schedule
      schedule_empty: "No events scheduled",
      schedule_title: "Your Wellness Schedule",
      schedule_subtitle: "Plan your healing activities and self-care routines",
      add_activity: "Add Activity",
      event_placeholder: "What would you like to schedule?",
      therapy_session: "Therapy Session",
      meditation: "Meditation",
      exercise: "Exercise",
      sleep_routine: "Sleep Routine",
      other: "Other",
      repeat_weekly: "Repeat weekly",
      recurrence: "Recurrence",
      one_time: "One-time",
      daily: "Daily",
      monthly: "Monthly",
      day_of_month_placeholder: "Day of month (1-31)",
      no_activities: "No activities scheduled for this day",
      chat_to_schedule:
        "Chat with your therapist to schedule wellness activities",
      weekly: "Weekly",
      wellness_tip: "Wellness Tip",
      wellness_tip_content:
        "Consistency is key to healing. Regular self-care activities, even small ones, can make a significant difference in your mental health journey.",
      new_event: "New event",
      event_name: "Event name",
      event_date: "Date",
      event_time: "Time",
      event_recurring: "Recurring",
      activity_completion_question: "Did you complete this activity?",
      not_completed: "Not Done",
      minutes: "minutes",
      
      // Tool processing messages
      thinking: "Thinking...",
      checking_schedule: "Checking your schedule...",
      parsing_date: "Understanding the date...",
      scheduling_session: "Scheduling your session...",
      saving_info: "Saving your information...",
      checking_progress: "Checking progress...",
      completing_anamnesis: "Completing anamnesis...",
      checking_tasks: "Checking your tasks...",
      creating_task: "Creating task...",
      checking_activities: "Checking activities...",
      checking_limits: "Checking limits...",

      // Update Dialog
      update_available: "Update Available! ✨",
      update_description: "A new version of the app is available with improvements and new features. Update now for the best experience.",
      current: "Current",
      latest: "Latest",
      whats_new: "What's new:",
      update_feature_1: "Performance improvements and bug fixes",
      update_feature_2: "Enhanced therapy session scheduling",
      update_feature_3: "Better chat experience",
      update_now: "Update Now",
      update_later: "Remind me later",

      // Settings
      profile: "Profile",
      notifications: "Notifications",
      language: "Language",
      theme: "Theme",
      subscription: "Subscription",
      premium_plan: "Premium Plan",
      valid_until: "Valid until",
      about: "About",
      help: "Help",
      enable_notifications: "Enable notifications",
      profile_picture: "Profile picture",
      display_name: "Display name",
      edit_profile: "Edit Profile",
      manage_subscription: "Manage Subscription",
      account: "Account",
      logout_description: "Sign out of your account",

      // Onboarding
      intake_welcome: "Welcome to Your Healing Journey",
      intake_intro:
        "I'd like to learn more about you to provide the best support. This is a safe space - share only what feels comfortable for you.",
      intake_next: "Continue",
      intake_back: "Previous",
      intake_complete: "Complete Intake",
      intake_completing: "Completing...",
      intake_skip: "Skip for now",
      intake_privacy:
        "Your responses are confidential and help me understand how to best support you",
      intake_progress:
        "Thank you for sharing. Your openness helps me support you better",
      intake_almost_done: "You're doing great! Just one more question",

      // Intake questions
      intake_q1: "What would you like me to call you?",
      intake_q1_placeholder: "You can use your real name or a preferred name",
      intake_q2:
        "What brings you here today? What challenges are you currently facing?",
      intake_q2_placeholder:
        "Describe what led you to seek support - anxiety, depression, difficult memories, relationship issues, etc.",
      intake_q3:
        "Have you experienced any significant life events or traumas that still affect you? (Only share what feels comfortable)",
      intake_q3_placeholder:
        "This could include loss, abuse, accidents, medical trauma, or other difficult experiences. Share only what you're ready to discuss.",
      intake_q4:
        "How do you currently cope when you're feeling overwhelmed or triggered?",
      intake_q4_placeholder:
        "Examples: breathing exercises, talking to friends, journaling, exercise, meditation, or other strategies you use",
      intake_q5: "Who or what provides support in your life right now?",
      intake_q5_placeholder:
        "This could include family, friends, therapists, support groups, pets, spiritual practices, etc.",
      intake_q6:
        "What would healing and wellbeing look like for you? What are your hopes for this journey?",
      intake_q6_placeholder:
        "Examples: feeling more at peace, better relationships, managing anxiety, processing difficult memories, building self-compassion",
    },
  },
  pt: {
    translation: {
      // Common
      app_name: "Jornada Consciente",
      loading: "Carregando...",
      save: "Salvar",
      cancel: "Cancelar",
      delete: "Excluir",
      edit: "Editar",
      confirm: "Confirmar",
      error: "Algo deu errado",
      error_temporary:
        "Houve uma atualização no sistema. Por favor, tente novamente.",
      error_connection:
        "Erro de conexão. Verifique sua internet e tente novamente.",
      error_network:
        "Sem conexão com a internet. Tente novamente em alguns instantes.",
      error_generic:
        "Ops! Algo deu errado. Por favor, tente enviar sua mensagem novamente.",
      success: "Sucesso!",
      add: "Adicionar",
      or: "ou",
      sending: "Enviando...",

      // Auth
      login: "Entrar",
      logout: "Sair",
      email: "Email",
      password: "Senha",
      email_placeholder: "seu@email.com",
      password_placeholder: "••••••••",
      forgot_password: "Esqueceu sua senha?",
      reset_password: "Redefinir Senha",
      reset_password_description: "Enviaremos um link para redefinir sua senha",
      reset_email_sent: "Verifique seu email",
      reset_email_sent_description:
        "Enviamos um link de redefinição de senha para seu email",
      send_reset_link: "Enviar link de redefinição",
      back_to_login: "Voltar ao login",
      reset_footer: "Lembra da sua senha?",
      login_error: "Email ou senha inválidos",
      login_subtitle: "Seu espaço seguro para cura e crescimento",
      login_footer: "Sua jornada para o bem-estar começa com um único passo",
      sign_in: "Iniciar Sua Jornada",
      signing_in: "Entrando...",
      safe_confidential: "Seguro & Confidencial",
      personalized_support: "Suporte Personalizado",
      available_24_7: "Disponível 24/7",
      signup_subtitle: "Comece sua jornada para o bem-estar",
      name: "Nome completo",
      name_placeholder: "Seu nome completo",
      phone: "Telefone",
      confirm_password: "Confirmar senha",
      confirm_password_placeholder: "••••••••",
      creating_account: "Criando conta...",
      create_account: "Começar minha jornada",
      already_have_account: "Já tem uma conta? Entre aqui",
      signup_footer:
        "Ao criar sua conta, você concorda com nossos termos de uso.",
      dont_have_account: "Não tem uma conta? Cadastre-se aqui",

      // Navigation
      chat: "Chat",
      tasks: "Tarefas",
      schedule: "Agenda",
      settings: "Ajustes",

      // Chat
      chat_placeholder: "Compartilhe o que está em sua mente...",
      chat_welcome:
        "Bem-vindo! Estou aqui para oferecer um espaço seguro para sua jornada de cura. Sou treinado para ajudá-lo a processar experiências e emoções difíceis. Como você está se sentindo hoje?",
      chat_empty: "Seu Espaço Seguro",
      chat_empty_subtitle:
        "Estou aqui para apoiá-lo em sua jornada de cura. Mas antes de começar, precis de algumas informações sobre você. Vamos começar, {{name}}?",
      chat_welcome_intro: "Estou aqui para apoiar você em sua jornada de cura e bem-estar. Este é um espaço seguro onde você pode:",
      share: "Compartilhar",
      share_desc: "seus pensamentos e sentimentos",
      explore: "Explorar",
      explore_desc: "suas emoções sem julgamento",
      work: "Trabalhar",
      work_desc: "questões que estão no seu coração",
      discover: "Descobrir",
      discover_desc: "novas perspectivas sobre sua vida",
      chat_welcome_anamnesis: "Antes de iniciarmos nossas conversas, preciso de algumas informações importantes sobre você para que eu possa te ajudar da melhor forma possível.",
      lets_start: "Vamos começar",

      // Tasks
      tasks_title: "Suas Tarefas de Cura",
      tasks_subtitle: "Pequenos passos em direção ao seu bem-estar",
      progress_today: "Progresso Hoje",
      keep_going: "Continue assim!",
      completed: "Concluída",
      tasks_empty: "Nenhuma tarefa ainda",
      task_complete: "Concluída",
      task_incomplete: "Pendente",
      new_task: "Nova tarefa",
      add_task_placeholder: "No que você gostaria de trabalhar?",
      active_tasks: "Tarefas Ativas",
      completed_tasks: "Concluídas",
      no_active_tasks:
        "Nenhuma tarefa ativa. Seu terapeuta sugerirá tarefas para você.",
      suggested_by_ai: "Sugerido para seu bem-estar",

      // Schedule
      schedule_empty: "Nenhum evento agendado",
      schedule_title: "Sua Agenda de Bem-estar",
      schedule_subtitle:
        "Planeje suas atividades de cura e rotinas de autocuidado",
      add_activity: "Adicionar Atividade",
      event_placeholder: "O que você gostaria de agendar?",
      therapy_session: "Sessão de Terapia",
      meditation: "Meditação",
      exercise: "Exercício",
      sleep_routine: "Rotina de Sono",
      other: "Outro",
      repeat_weekly: "Repetir semanalmente",
      recurrence: "Recorrência",
      one_time: "Única",
      daily: "Diária",
      monthly: "Mensal",
      day_of_month_placeholder: "Dia do mês (1-31)",
      no_activities: "Nenhuma atividade agendada para este dia",
      chat_to_schedule:
        "Converse com seu terapeuta para agendar atividades de bem-estar",
      weekly: "Semanalmente",
      wellness_tip: "Dica de Bem-estar",
      wellness_tip_content:
        "A consistência é fundamental para a cura. Atividades regulares de autocuidado, mesmo pequenas, podem fazer uma diferença significativa em sua jornada de saúde mental.",
      new_event: "Novo evento",
      event_name: "Nome do evento",
      event_date: "Data",
      event_time: "Hora",
      event_recurring: "Recorrente",
      activity_completion_question: "Você completou esta atividade?",
      not_completed: "Não Feito",
      minutes: "minutos",
      
      // Tool processing messages
      thinking: "Pensando...",
      checking_schedule: "Verificando sua agenda...",
      parsing_date: "Entendendo a data...",
      scheduling_session: "Agendando sua sessão...",
      saving_info: "Salvando suas informações...",
      checking_progress: "Verificando progresso...",
      completing_anamnesis: "Completando anamnese...",
      checking_tasks: "Verificando suas tarefas...",
      creating_task: "Criando tarefa...",
      checking_activities: "Verificando atividades...",
      checking_limits: "Verificando limites...",

      // Update Dialog
      update_available: "Atualização Disponível! ✨",
      update_description: "Uma nova versão do app está disponível com melhorias e novos recursos. Atualize agora para a melhor experiência.",
      current: "Atual",
      latest: "Última",
      whats_new: "O que há de novo:",
      update_feature_1: "Melhorias de desempenho e correções de bugs",
      update_feature_2: "Agendamento de sessões aprimorado",
      update_feature_3: "Experiência de chat melhorada",
      update_now: "Atualizar Agora",
      update_later: "Lembrar mais tarde",

      // Settings
      profile: "Perfil",
      notifications: "Notificações",
      language: "Idioma",
      theme: "Tema",
      subscription: "Assinatura",
      premium_plan: "Plano Premium",
      valid_until: "Válido até",
      about: "Sobre",
      help: "Ajuda",
      enable_notifications: "Ativar notificações",
      profile_picture: "Foto de perfil",
      display_name: "Nome de exibição",
      edit_profile: "Editar Perfil",
      manage_subscription: "Gerenciar Assinatura",
      account: "Conta",
      logout_description: "Sair da sua conta",

      // Onboarding
      intake_welcome: "Bem-vindo à Sua Jornada de Cura",
      intake_intro:
        "Gostaria de conhecer mais sobre você para oferecer o melhor suporte. Este é um espaço seguro - compartilhe apenas o que for confortável para você.",
      intake_next: "Continuar",
      intake_back: "Anterior",
      intake_complete: "Completar Anamnese",
      intake_completing: "Completando...",
      intake_skip: "Pular por agora",
      intake_privacy:
        "Suas respostas são confidenciais e me ajudam a entender como melhor apoiá-lo",
      intake_progress:
        "Obrigado por compartilhar. Sua abertura me ajuda a apoiá-lo melhor",
      intake_almost_done: "Você está indo muito bem! Só mais uma pergunta",

      // Intake questions
      intake_q1: "Como você gostaria que eu te chamasse?",
      intake_q1_placeholder:
        "Você pode usar seu nome real ou um nome preferido",
      intake_q2:
        "O que te traz aqui hoje? Quais desafios você está enfrentando atualmente?",
      intake_q2_placeholder:
        "Descreva o que levou você a buscar apoio - ansiedade, depressão, memórias difíceis, problemas de relacionamento, etc.",
      intake_q3:
        "Você vivenciou algum evento significativo ou trauma que ainda te afeta? (Compartilhe apenas o que for confortável)",
      intake_q3_placeholder:
        "Isso pode incluir perdas, abusos, acidentes, traumas médicos ou outras experiências difíceis. Compartilhe apenas o que estiver pronto para discutir.",
      intake_q4:
        "Como você atualmente lida quando está se sentindo sobrecarregado ou ativado?",
      intake_q4_placeholder:
        "Exemplos: exercícios de respiração, conversar com amigos, escrever em diário, exercícios físicos, meditação ou outras estratégias que você usa",
      intake_q5: "Quem ou o que oferece suporte em sua vida atualmente?",
      intake_q5_placeholder:
        "Isso pode incluir família, amigos, terapeutas, grupos de apoio, animais de estimação, práticas espirituais, etc.",
      intake_q6:
        "Como seria a cura e o bem-estar para você? Quais são suas esperanças para esta jornada?",
      intake_q6_placeholder:
        "Exemplos: sentir-se mais em paz, relacionamentos melhores, gerenciar ansiedade, processar memórias difíceis, construir autocompaixão",
    },
  },
  es: {
    translation: {
      // Common
      app_name: "Viaje Consciente",
      loading: "Cargando...",
      save: "Guardar",
      cancel: "Cancelar",
      delete: "Eliminar",
      edit: "Editar",
      confirm: "Confirmar",
      error: "Algo salió mal",
      error_temporary:
        "Actualización del sistema en progreso. Por favor, inténtalo de nuevo.",
      error_connection:
        "Error de conexión. Verifica tu internet e inténtalo de nuevo.",
      error_network:
        "Sin conexión a internet. Inténtalo de nuevo en unos momentos.",
      error_generic:
        "¡Ups! Algo salió mal. Por favor, intenta enviar tu mensaje de nuevo.",
      success: "¡Éxito!",
      add: "Agregar",
      or: "o",
      sending: "Enviando...",

      // Auth
      login: "Iniciar sesión",
      logout: "Cerrar sesión",
      email: "Correo electrónico",
      password: "Contraseña",
      email_placeholder: "tu@correo.com",
      password_placeholder: "••••••••",
      forgot_password: "¿Olvidaste tu contraseña?",
      reset_password: "Restablecer Contraseña",
      reset_password_description:
        "Te enviaremos un enlace para restablecer tu contraseña",
      reset_email_sent: "Revisa tu correo",
      reset_email_sent_description:
        "Enviamos un enlace de restablecimiento de contraseña a tu correo",
      send_reset_link: "Enviar enlace de restablecimiento",
      back_to_login: "Volver al inicio de sesión",
      reset_footer: "¿Recuerdas tu contraseña?",
      login_error: "Correo o contraseña inválidos",
      login_subtitle: "Tu espacio seguro para sanar y crecer",
      login_footer: "Tu viaje hacia el bienestar comienza con un solo paso",
      sign_in: "Comenzar Tu Viaje",
      signing_in: "Iniciando sesión...",
      safe_confidential: "Seguro & Confidencial",
      personalized_support: "Soporte Personalizado",
      available_24_7: "Disponible 24/7",
      signup_subtitle: "Comienza tu viaje hacia el bienestar",
      name: "Nombre completo",
      name_placeholder: "Tu nombre completo",
      phone: "Teléfono",
      confirm_password: "Confirmar contraseña",
      confirm_password_placeholder: "••••••••",
      creating_account: "Creando cuenta...",
      create_account: "Comenzar mi viaje",
      already_have_account: "¿Ya tienes una cuenta? Inicia sesión aquí",
      signup_footer: "Al crear tu cuenta, aceptas nuestros términos de uso",
      dont_have_account: "¿No tienes una cuenta? Regístrate aquí",

      // Navigation
      chat: "Chat",
      tasks: "Tareas",
      schedule: "Agenda",
      settings: "Configuración",

      // Chat
      chat_placeholder: "Comparte lo que está en tu mente...",
      chat_welcome:
        "¡Bienvenido! Estoy aquí para brindarte un espacio seguro en tu viaje de sanación. Estoy entrenado para ayudarte a procesar experiencias y emociones difíciles. ¿Cómo te sientes hoy?",
      chat_empty: "Tu Espacio Seguro",
      chat_empty_subtitle:
        "Estoy aquí para apoyarte en tu viaje de sanación. Comparte lo que está en tu mente cuando estés listo.",
      chat_welcome_intro: "Estoy aquí para apoyarte en tu viaje de sanación y bienestar. Este es un espacio seguro donde puedes:",
      share: "Compartir",
      share_desc: "tus pensamientos y sentimientos",
      explore: "Explorar",
      explore_desc: "tus emociones sin juicio",
      work: "Trabajar",
      work_desc: "temas que están en tu corazón",
      discover: "Descubrir",
      discover_desc: "nuevas perspectivas sobre tu vida",
      chat_welcome_anamnesis: "Antes de comenzar nuestras conversaciones, necesito información importante sobre ti para poder ayudarte de la mejor manera posible.",
      lets_start: "Comencemos",

      // Tasks
      tasks_title: "Tus Tareas de Sanación",
      tasks_subtitle: "Pequeños pasos hacia tu bienestar",
      progress_today: "Progreso Hoy",
      keep_going: "¡Sigue así!",
      completed: "Completada",
      tasks_empty: "No hay tareas aún",
      task_complete: "Completada",
      task_incomplete: "Pendiente",
      new_task: "Nueva tarea",
      add_task_placeholder: "¿En qué te gustaría trabajar?",
      active_tasks: "Tareas Activas",
      completed_tasks: "Completadas",
      no_active_tasks:
        "No hay tareas activas. Tu terapeuta sugerirá tareas para ti.",
      suggested_by_ai: "Sugerido para tu bienestar",

      // Schedule
      schedule_empty: "No hay eventos programados",
      schedule_title: "Tu Agenda de Bienestar",
      schedule_subtitle:
        "Planifica tus actividades de sanación y rutinas de autocuidado",
      add_activity: "Agregar Actividad",
      event_placeholder: "¿Qué te gustaría programar?",
      therapy_session: "Sesión de Terapia",
      meditation: "Meditación",
      exercise: "Ejercicio",
      sleep_routine: "Rutina de Sueño",
      other: "Otro",
      repeat_weekly: "Repetir semanalmente",
      recurrence: "Recurrencia",
      one_time: "Única",
      daily: "Diaria",
      monthly: "Mensual",
      day_of_month_placeholder: "Día del mes (1-31)",
      no_activities: "No hay actividades programadas para este día",
      chat_to_schedule:
        "Habla con tu terapeuta para programar actividades de bienestar",
      weekly: "Semanalmente",
      wellness_tip: "Consejo de Bienestar",
      wellness_tip_content:
        "La consistencia es clave para la sanación. Las actividades regulares de autocuidado, incluso las pequeñas, pueden marcar una diferencia significativa en tu viaje de salud mental.",
      new_event: "Nuevo evento",
      event_name: "Nombre del evento",
      event_date: "Fecha",
      event_time: "Hora",
      event_recurring: "Recurrente",
      activity_completion_question: "¿Completaste esta actividad?",
      not_completed: "No Hecho",
      minutes: "minutos",
      
      // Tool processing messages
      thinking: "Pensando...",
      checking_schedule: "Verificando tu agenda...",
      parsing_date: "Entendiendo la fecha...",
      scheduling_session: "Programando tu sesión...",
      saving_info: "Guardando tu información...",
      checking_progress: "Verificando progreso...",
      completing_anamnesis: "Completando anamnesis...",
      checking_tasks: "Verificando tus tareas...",
      creating_task: "Creando tarea...",
      checking_activities: "Verificando actividades...",
      checking_limits: "Verificando límites...",

      // Update Dialog
      update_available: "¡Actualización Disponible! ✨",
      update_description: "Una nueva versión de la aplicación está disponible con mejoras y nuevas características. Actualiza ahora para la mejor experiencia.",
      current: "Actual",
      latest: "Última",
      whats_new: "Qué hay de nuevo:",
      update_feature_1: "Mejoras de rendimiento y corrección de errores",
      update_feature_2: "Programación mejorada de sesiones",
      update_feature_3: "Mejor experiencia de chat",
      update_now: "Actualizar Ahora",
      update_later: "Recordar más tarde",

      // Settings
      profile: "Perfil",
      notifications: "Notificaciones",
      language: "Idioma",
      theme: "Tema",
      subscription: "Suscripción",
      premium_plan: "Plan Premium",
      valid_until: "Válido hasta",
      about: "Acerca de",
      help: "Ayuda",
      enable_notifications: "Activar notificaciones",
      profile_picture: "Foto de perfil",
      display_name: "Nombre para mostrar",
      edit_profile: "Editar Perfil",
      manage_subscription: "Gestionar Suscripción",
      account: "Cuenta",
      logout_description: "Cerrar sesión de tu cuenta",

      // Onboarding
      intake_welcome: "Bienvenido a Tu Viaje de Sanación",
      intake_intro:
        "Me gustaría conocerte mejor para brindarte el mejor apoyo. Este es un espacio seguro - comparte solo lo que te resulte cómodo.",
      intake_next: "Continuar",
      intake_back: "Anterior",
      intake_complete: "Completar Evaluación",
      intake_completing: "Completando...",
      intake_skip: "Omitir por ahora",
      intake_privacy:
        "Tus respuestas son confidenciales y me ayudan a entender cómo apoyarte mejor",
      intake_progress:
        "Gracias por compartir. Tu apertura me ayuda a apoyarte mejor",
      intake_almost_done: "¡Lo estás haciendo muy bien! Solo una pregunta más",

      // Intake questions
      intake_q1: "¿Cómo te gustaría que te llame?",
      intake_q1_placeholder: "Puedes usar tu nombre real o uno preferido",
      intake_q2:
        "¿Qué te trae aquí hoy? ¿Qué desafíos estás enfrentando actualmente?",
      intake_q2_placeholder:
        "Describe lo que te llevó a buscar apoyo - ansiedad, depresión, recuerdos difíciles, problemas de relación, etc.",
      intake_q3:
        "¿Has experimentado algún evento significativo o trauma que aún te afecte? (Comparte solo lo que te resulte cómodo)",
      intake_q3_placeholder:
        "Esto puede incluir pérdidas, abusos, accidentes, traumas médicos u otras experiencias difíciles. Comparte solo lo que estés listo para discutir.",
      intake_q4:
        "¿Cómo manejas actualmente cuando te sientes abrumado o activado?",
      intake_q4_placeholder:
        "Ejemplos: ejercicios de respiración, hablar con amigos, escribir en un diario, ejercicio físico, meditación u otras estrategias que uses",
      intake_q5: "¿Quién o qué te brinda apoyo en tu vida actualmente?",
      intake_q5_placeholder:
        "Esto puede incluir familia, amigos, terapeutas, grupos de apoyo, mascotas, prácticas espirituales, etc.",
      intake_q6:
        "¿Cómo sería la sanación y el bienestar para ti? ¿Cuáles son tus esperanzas para este viaje?",
      intake_q6_placeholder:
        "Ejemplos: sentirte más en paz, mejores relaciones, manejar la ansiedad, procesar recuerdos difíciles, construir autocompasión",
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  });

export default i18n;
