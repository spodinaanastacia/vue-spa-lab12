import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
    state: () => ({
        infoText: 'Привет! Это Vue SPA приложение с Pinia.',
        users: [],
        isLoading: false,
        formTitle: '',
        formBody: ''
    }),

    actions: {
        async fetchUsers() {
            this.isLoading = true;
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/users');
                this.users = await res.json();
            } catch (err) {
                console.error(err);
            } finally {
                this.isLoading = false;
            }
        },

        async submitForm() {
            const data = {
                title: this.formTitle,
                body: this.formBody,
                userId: 1
            };

            const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                headers: { 'Content-type': 'application/json; charset=UTF-8' },
                body: JSON.stringify(data)
            });
            
            const json = await res.json();
            alert('Успешно отправлено! ID: ' + json.id);
            this.formTitle = '';
            this.formBody = '';
        }
    }
})