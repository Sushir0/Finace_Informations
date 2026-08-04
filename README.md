# Finace — Landing Page & Portfólio Técnico

Esta é a página oficial de apresentação e portfólio de engenharia do **Finace**, um ecossistema nativo de gerenciamento financeiro pessoal e coletivo. O objetivo deste repositório é documentar os pilares arquiteturais, decisões de design e a infraestrutura que sustentam o aplicativo.



---

## 🛠️ Arquitetura e Tech Stack do Aplicativo Mobile

O core do Finace foi totalmente reconstruído do zero para garantir alta performance, resiliência e uma experiência fluida. Os principais pilares de engenharia do app incluem:

*   **Linguagem:** Kotlin
*   **Interface UI:** Jetpack Compose (Design System proprietário com múltiplos estilos visuais: Minimalista, Outlined, Liquid Glass, Elevated)
*   **Padrão de Arquitetura:** MVVM acoplado a princípios de Clean Architecture (UI -> ViewModels -> UseCases -> Repositories -> DAOs)
*   **Gerenciamento de Estado:** Reatividade ponta a ponta com Kotlin Flows (`StateFlow` / `SharedFlow`)
*   **Persistência Local:** RoomDB (Modelagem relacional complexa com alto desempenho de leitura e cache Offline-First)
*   **Infraestrutura em Nuvem:** Firebase (Authentication para controle de acesso seguro e Realtime DB para sincronização dinâmica de escopos residenciais)
*   **Injeção de Dependência:** Koin

---

## 📲 Download e Disponibilidade

O aplicativo **Finace** já está disponível para o público na Google Play Store. Você pode baixar e começar a organizar suas finanças familiares agora mesmo:

[![Disponível no Google Play](https://play.google.com/intl/en_us/badges/static/images/badges/pt-br_badge_web_generic.png)](https://play.google.com/store/apps/details?id=com.ciroroberto.finance)

*Nota: O selo do Google Play e a respectiva marca são marcas registradas da Google LLC.*

---

## 🚀 Sobre esta Landing Page

O site foi desenvolvido seguindo preceitos de design limpo, dark mode funcional e foco em métricas de leitura rápida para recrutadores técnicos e engenheiros de software. 

*   Provisionamento dinâmico de links e termos legais via integração com o Firebase.
*   Internacionalização nativa configurada para suporte a múltiplos idiomas.

---

## ⚖️ Licença e Direitos

Direitos de design e código de propriedade intelectual por Ciro Roberto da Rocha. Todos os direitos reservados.