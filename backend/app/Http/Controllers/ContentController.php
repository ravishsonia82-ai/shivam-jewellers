<?php

namespace App\Http\Controllers;

use App\Models\Content;
use App\Services\AdminAuth;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ContentController extends Controller
{
    /**
     * Return the full content object keyed by section name.
     */
    public function index(): JsonResponse
    {
        $content = Content::all()->mapWithKeys(
            fn (Content $item) => [$item->section => $item->data]
        );

        return response()->json($content);
    }

    /**
     * Verify the admin email + password and issue a signed access token.
     */
    public function login(Request $request, AdminAuth $adminAuth): JsonResponse
    {
        $email = (string) $request->input('email');
        $password = (string) $request->input('password');

        if (! $adminAuth->attempt($email, $password)) {
            return response()->json(['error' => 'Incorrect email or password'], 401);
        }

        return response()->json([
            'token' => $adminAuth->issueToken(),
            'user' => ['email' => strtolower(trim($email))],
        ]);
    }

    /**
     * Replace an entire section (object or array).
     */
    public function updateSection(Request $request, string $section): JsonResponse
    {
        if (! $this->sectionExists($section)) {
            return response()->json(['error' => 'Section not found'], 404);
        }

        $data = $request->all();
        Content::updateOrCreate(['section' => $section], ['data' => $data]);

        return response()->json($data);
    }

    /**
     * Append an item to an array section.
     */
    public function addItem(Request $request, string $section): JsonResponse
    {
        $content = $this->arraySection($section);

        if (! $content) {
            return response()->json(['error' => 'Not an array section'], 400);
        }

        $items = $content->data;
        $item = $request->all();

        if (empty($item['id'])) {
            $item['id'] = 'item-'.Str::random(10);
        }

        $items[] = $item;
        $content->update(['data' => array_values($items)]);

        return response()->json($item, 201);
    }

    /**
     * Update a single item inside an array section.
     */
    public function updateItem(Request $request, string $section, string $id): JsonResponse
    {
        $content = $this->arraySection($section);

        if (! $content) {
            return response()->json(['error' => 'Not an array section'], 400);
        }

        $items = $content->data;
        $index = $this->findIndex($items, $id);

        if ($index === null) {
            return response()->json(['error' => 'Item not found'], 404);
        }

        $items[$index] = array_merge(
            $items[$index],
            $request->all(),
            ['id' => $items[$index]['id'] ?? $id]
        );
        $content->update(['data' => array_values($items)]);

        return response()->json($items[$index]);
    }

    /**
     * Remove a single item from an array section.
     */
    public function deleteItem(Request $request, string $section, string $id): JsonResponse
    {
        $content = $this->arraySection($section);

        if (! $content) {
            return response()->json(['error' => 'Not an array section'], 400);
        }

        $items = $content->data;
        $index = $this->findIndex($items, $id);

        if ($index === null) {
            return response()->json(['error' => 'Item not found'], 404);
        }

        $removed = $items[$index];
        unset($items[$index]);
        $content->update(['data' => array_values($items)]);

        return response()->json($removed);
    }

    /**
     * Fetch an array section, or null when it is missing/not an array.
     */
    private function arraySection(string $section): ?Content
    {
        $content = Content::where('section', $section)->first();

        if (! $content || ! is_array($content->data)) {
            return null;
        }

        return $content;
    }

    private function sectionExists(string $section): bool
    {
        return Content::where('section', $section)->exists();
    }

    /**
     * @param  array<int, mixed>  $items
     */
    private function findIndex(array $items, string $id): ?int
    {
        foreach ($items as $index => $item) {
            if (is_array($item) && (string) ($item['id'] ?? '') === (string) $id) {
                return $index;
            }
        }

        return null;
    }
}
