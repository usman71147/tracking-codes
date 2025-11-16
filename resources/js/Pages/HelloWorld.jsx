import React from "react";
import Layout from "@/components/Layout";
import { T } from "@tolgee/react";

export default function HelloWorld() {
    return (
        <Layout>
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">
                        <T keyName="hello.title" defaultValue="Hello World" />
                    </h1>
                    <p className="text-lg text-gray-600">
                        <T
                            keyName="hello.subtitle"
                            defaultValue="Welcome to Laravel with Inertia.js and React!"
                        />
                    </p>
                </div>
            </div>
        </Layout>
    );
}