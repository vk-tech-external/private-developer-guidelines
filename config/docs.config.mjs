export const config = {
    main: {
        projectName: 'Руководство разработчика',
        copyright: '© %year% Private Cloud',
        analytics: null,
        scriptManager: 'https://vkcs-scripts.mrgcdn.ru/master/help.js',
        locales: ['ru'],
    },
    breadcrumbs: {
        projectName: null,
        docsName: 'Руководство разработчика',
        isDisableBaseLevel: false
    },
    leftMenu: {
            startLevel: 2,
        },
    contacts: {
        useNativeSupportUrl: false,
        url: 'https://support.mcs.mail.ru/login/oauth2/authorization/vkcloud',
    },
    paths: {
        policy: '/additionals/start/legal/policy-privacy',
    },
    enablers: {
        auth: false,
        likeDislike: false,
        sentry: false,
        editOnGithub: false,
        telegramSupport: false,
    },
    translations: {
        ru: {
            'LeftNavMenu.backLink.title': 'Все разделы',
        },
    },
};

